document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("changeTextButton");
  const text = document.getElementById("introText");
  const form = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");

  if (button && text) {
    button.addEventListener("click", function () {
      text.textContent = "WELCOME TO THE WORLD OF AVIATION";
    });
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      feedback.textContent = "✅ Mensaje enviado correctamente. ¡Gracias por contactarnos!";
      feedback.style.color = "green";
      form.reset();
    });
  }
});
