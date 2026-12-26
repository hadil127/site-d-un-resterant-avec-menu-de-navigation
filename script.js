// Menu hamburger : ouverture et fermeture sur petit écran
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  const opened = navLinks.classList.toggle("open");
  hamburger.setAttribute("aria-expanded", String(opened));
  hamburger.textContent = opened ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.textContent = "☰";
  });
});

// Validation JavaScript du formulaire de réservation
const form = document.getElementById("reservation-form");
const dateInput = document.getElementById("booking-date");

// Empêche de choisir une date passée
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const date = dateInput.value;
  const guests = document.getElementById("guests").value;

  document.getElementById("name-error").textContent =
    name.length >= 2 ? "" : "Veuillez saisir un nom valide.";
  document.getElementById("date-error").textContent =
    date && date >= localToday ? "" : "Choisissez une date valide (aujourd'hui ou après).";
  document.getElementById("guests-error").textContent =
    guests ? "" : "Veuillez choisir le nombre de personnes.";

  if (name.length >= 2 && date && date >= localToday && guests) {
    document.getElementById("form-message").textContent =
      `Merci ${name} ! Votre demande pour ${guests} personne(s) le ${date} est validée (démo).`;
    form.reset();
    dateInput.min = localToday;
  } else {
    document.getElementById("form-message").textContent = "";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
