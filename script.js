const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
  }
});

const form = document.querySelector("#join-form");
const formMessage = document.querySelector("#form-message");
const fields = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    message: "Please enter your name (at least 2 characters).",
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "Please enter a valid email address.",
  },
  department: {
    input: document.querySelector("#department"),
    error: document.querySelector("#department-error"),
    message: "Please choose your department.",
  },
  year: {
    input: document.querySelector("#year"),
    error: document.querySelector("#year-error"),
    message: "Please choose your year of study.",
  },
};

function validateField(field) {
  const isValid = field.input.checkValidity();
  field.error.textContent = isValid ? "" : field.message;
  field.input.closest(".form-row").classList.toggle("has-error", !isValid);
  field.input.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("blur", () => validateField(field));
  field.input.addEventListener("input", () => {
    if (field.error.textContent) validateField(field);
  });
  field.input.addEventListener("change", () => {
    if (field.error.textContent) validateField(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formMessage.textContent = "";
  const isValid = Object.values(fields).map(validateField).every(Boolean);

  if (!isValid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  formMessage.textContent = "You're on the list! We'll be in touch soon.";
  form.reset();
  Object.values(fields).forEach((field) => {
    field.input.removeAttribute("aria-invalid");
    field.input.closest(".form-row").classList.remove("has-error");
  });
});
