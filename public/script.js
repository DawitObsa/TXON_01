const contactForm = document.getElementById("contact-form");
const responseMessage = document.getElementById("response-message");
const submitButton = document.getElementById("submit-button");

contactForm.addEventListener("submit", async (event) => {
  // Stop the browser from reloading the page on form submission.
  event.preventDefault();

  const formData = new FormData(contactForm);
  const messageData = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message")
  };

  responseMessage.textContent = "Sending message...";
  submitButton.disabled = true;

  try {
    // Send the form data to the Express POST route as JSON.
    const response = await fetch("/send-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(messageData)
    });

    const result = await response.json();
    responseMessage.textContent = result.message;

    if (response.ok && result.success) {
      contactForm.reset();
    }
  } catch (error) {
    responseMessage.textContent =
      "Could not send the message. Please check that the server is running and try again.";
  } finally {
    submitButton.disabled = false;
  }
});
