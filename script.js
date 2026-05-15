const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  formMessage.textContent =
    "Thank you for contacting Learning Material. We will respond soon!";

  contactForm.reset();
});