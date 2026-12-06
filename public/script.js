const contactForm = document.getElementById("contact-form");
const responseMessage = document.getElementById("response-message");
const submitButton = document.getElementById("submit-button");

document.querySelectorAll("[data-reveal]").forEach((element) => {
  requestAnimationFrame(() => element.classList.add("visible"));
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  submitButton.disabled = true;
  responseMessage.textContent = "Sending your signal...";
  try {
    const response = await fetch("/send-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
      })
    });
    const result = await response.json();
    responseMessage.textContent = result.message || "Message received.";
    responseMessage.style.color = response.ok ? "#82e9ff" : "#ff9d9d";
    if (response.ok) contactForm.reset();
  } catch {
    responseMessage.textContent = "The server is offline. Please try again.";
    responseMessage.style.color = "#ff9d9d";
  } finally {
    submitButton.disabled = false;
  }
});
