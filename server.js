const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const messagesFile = path.join(__dirname, "data", "messages.json");
const messageClients = new Set();

app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true, limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/message-events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();
  res.write("retry: 5000\\n\\n");
  messageClients.add(res);
  req.on("close", () => messageClients.delete(res));
});

function broadcastMessage(message) {
  const payload = "data: " + JSON.stringify(message) + "\\n\\n";
  for (const client of messageClients) client.write(payload);
}

app.get("/send-message", (_req, res) => {
  res.status(405).json({
    success: false,
    message: "This endpoint accepts POST requests from the contact form.",
    method: "POST"
  });
});

app.post("/send-message", (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  const website = typeof req.body?.website === "string" ? req.body.website.trim() : "";

  // Quietly accept honeypot submissions without logging them.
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

  console.log("\nNew contact message received:");
  console.log({ name, email, message, receivedAt: new Date().toISOString() });

  return res.status(201).json({
    success: true,
    message: "Message received — I’ll get back to you soon."
  });
});

app.listen(PORT, () => {
  console.log("Portfolio server is running at http://localhost:" + PORT);
});
