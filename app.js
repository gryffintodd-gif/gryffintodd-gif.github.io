// Small behaviours only: the mobile menu and the track-record strip.
// The site works without JavaScript; these just add the toggles.

// Mobile menu: show/hide the nav on small screens.
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });
}

// Track record: clicking a number reveals the role and dates behind it,
// so a recruiter can trace every claim back to where it came from.
document.querySelectorAll(".stat").forEach((btn) => {
  btn.addEventListener("click", () => {
    const shown = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!shown));
  });
});

// Keep the footer year current.
const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();
