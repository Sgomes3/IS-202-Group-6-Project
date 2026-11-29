const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      formStatus.textContent = "Please complete every field with valid information.";
      contactForm.classList.add("was-validated");
      return;
    }

    formStatus.textContent = "Thanks! Your message is ready to send.";
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
}
