const contactForm = document.getElementById("contact-form");
const responseMessage = document.getElementById("response-message");
const submitButton = document.getElementById("submit-button");
const messageInput = document.getElementById("message");
const messageCount = document.getElementById("message-count");

document.querySelectorAll("[data-reveal]").forEach((element) => {
  requestAnimationFrame(() => element.classList.add("visible"));
});

function setResponse(message, type) {
  responseMessage.textContent = message;
  responseMessage.dataset.type = type;
}

function updateCount() {
  messageCount.textContent = messageInput.value.length + " / 1000";
}

messageInput.addEventListener("input", updateCount);
updateCount();

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    setResponse("Please check the highlighted fields.", "error");
    return;
  }

  const data = Object.fromEntries(new FormData(contactForm).entries());
  submitButton.disabled = true;
  submitButton.classList.add("is-loading");
  submitButton.innerHTML = "Sending <span>•••</span>";
  setResponse("Sending your signal...", "loading");

  try {
    const response = await fetch("/send-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Please check your details.");
    setResponse(result.message, "success");
    contactForm.classList.add("sent");
    contactForm.reset();
    updateCount();
  } catch (error) {
    setResponse(error.message || "The server is offline. Please try again.", "error");
    contactForm.classList.remove("sent");
  } finally {
    submitButton.disabled = false;
    submitButton.classList.remove("is-loading");
    submitButton.innerHTML = "Send the signal <span>↗</span>";
  }
});


const inboxStatus = document.getElementById("inbox-status");
const messageStream = new EventSource("/message-events");
messageStream.onopen = () => {
  if (inboxStatus) inboxStatus.textContent = "● Live inbox connected";
};
messageStream.onerror = () => {
  if (inboxStatus) inboxStatus.textContent = "○ Live inbox reconnecting...";
};
messageStream.onmessage = () => {
  if (inboxStatus) inboxStatus.textContent = "● Message received in real time";
};
