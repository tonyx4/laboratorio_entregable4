document.addEventListener("DOMContentLoaded", function () {
  const button = document.getElementById("changeTextButton");
  const text = document.getElementById("introText");

  if (button && text) {
    button.addEventListener("click", function () {
      text.textContent = "WELCOME TO THE WORLD OF AVIATION";
    });
  }
});
