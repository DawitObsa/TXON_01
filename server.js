require("dotenv").config();
const express = require("express");
const fs = require("fs/promises");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
const PORT = process.env.PORT || 3000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const messagesFile = path.join(__dirname, "data", "messages.json");
const messageClients = new Set();
const contactTo = process.env.CONTACT_TO || "devaobsa@gmail.com";
const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
const mailer = smtpConfigured ? nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: String(process.env.SMTP_SECURE || "true") === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
}) : null;

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({ ok: true, emailDeliveryConfigured: smtpConfigured, recipient: contactTo });
});

app.get("/message-events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();
  res.write("retry: 5000\n\n");
  messageClients.add(res);
  req.on("close", () => messageClients.delete(res));
});

app.get("/send-message", (_req, res) => {
  res.status(405).json({
    success: false,
    message: "This endpoint accepts POST requests from the contact form.",
    method: "POST"
  });
});

function broadcastMessage(message) {
  const payload = "data: " + JSON.stringify(message) + "\n\n";
  for (const client of messageClients) client.write(payload);
}

function cleanHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[character]));
}

async function saveMessage(entry) {
  const messages = JSON.parse(await fs.readFile(messagesFile, "utf8"));
  messages.push(entry);
  await fs.writeFile(messagesFile, JSON.stringify(messages, null, 2) + "\n");
}

app.post("/send-message", async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const website = typeof req.body?.website === "string" ? req.body.website.trim() : "";

  if (website) return res.status(201).json({ success: true, message: "Message Received!" });
  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ success: false, message: "Please enter a name between 2 and 80 characters." });
  }
  if (!emailPattern.test(email) || email.length > 160) {
    return res.status(400).json({ success: false, message: "Please enter a valid email address." });
  }
  if (message.length < 10 || message.length > 1000) {
    return res.status(400).json({ success: false, message: "Your message should be between 10 and 1,000 characters." });
  }
  const entry = { name, email, message, receivedAt: new Date().toISOString(), deliveryStatus: "pending" };

  if (!mailer) {
    entry.deliveryStatus = "logged";
    try {
      await saveMessage(entry);
      broadcastMessage(entry);
      console.log("Contact message logged locally; SMTP is not configured yet:", { name, email, message });
      return res.status(201).json({
        success: true,
        emailDelivered: false,
        message: "Message received successfully. Email delivery will activate when SMTP is configured."
      });
    } catch (error) {
      console.error("Could not save contact message:", error.message);
      return res.status(500).json({ success: false, message: "The message could not be saved. Please try again." });
    }
  }
  try {
    await mailer.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: contactTo,
      replyTo: email,
      subject: "[TXON Portfolio] New message from " + name,
      text: "Name: " + name + "\nEmail: " + email + "\n\n" + message,
      html: "<h2>New portfolio message</h2><p><b>Name:</b> " + cleanHtml(name) +
        "</p><p><b>Email:</b> " + cleanHtml(email) + "</p><p>" +
        cleanHtml(message).replace(/\n/g, "<br>") + "</p>"
    });
    entry.deliveryStatus = "sent";
    await saveMessage(entry);
    broadcastMessage(entry);
    console.log("Contact email sent to " + contactTo + " from " + email);
    return res.status(201).json({
      success: true,
      message: "Message sent successfully. I’ll get back to you soon."
    });
  } catch (error) {
    entry.deliveryStatus = "failed";
    console.error("Contact email failed:", error.message);
    try { await saveMessage(entry); } catch (saveError) { console.error(saveError); }
    return res.status(502).json({
      success: false,
      message: "The message could not be delivered right now. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log("Portfolio server is running at http://localhost:" + PORT);
});
