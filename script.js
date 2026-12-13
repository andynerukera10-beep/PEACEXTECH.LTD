/* =========================================
   PEACEX TECHNOLOGIES
   Smart Home Robotics Website
========================================= */

/* 1. MOBILE NAVIGATION MENU */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", function () {
    // Open or close the menu
    const isOpen = navigation.classList.toggle("open");

    // Update accessibility information
    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
  });

  // Close the menu when a navigation link is clicked
  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navigation.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

/* 2. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* 3. CONTACT FORM DEMO */

const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", function (event) {
    // Stop the page from reloading
    event.preventDefault();

    // Display a demo confirmation
    formNote.textContent =
      "Thank you for your interest in PEACEX! " +
      "This is a demo form and your message has not been sent.";

    formNote.classList.add("is-success");
  });
}
