const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON and HTML form data.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve the portfolio files from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Receive contact messages from the portfolio form.
app.post("/send-message", (req, res) => {
  const { name, email, message } = req.body;

  if (
    typeof name !== "string" || !name.trim() ||
    typeof email !== "string" || !email.trim() ||
    typeof message !== "string" || !message.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Please complete all fields."
    });
  }

  // For this beginner task, display the message in the server terminal.
  console.log("\nNew contact message received:");
  console.log({ name: name.trim(), email: email.trim(), message: message.trim() });

  return res.status(200).json({
    success: true,
    message: "Message Received! Thank you for contacting me."
  });
});

app.listen(PORT, () => {
  console.log(`Portfolio server is running at http://localhost:${PORT}`);
});
