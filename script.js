// Navigation, footer year and accessible demo enquiry form
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("inquiry-form");
const note = document.getElementById("form-note");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent(`Event enquiry — ${data.get("event")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nEvent: ${data.get("event")}\nGuests: ${data.get("guests")}\n\nMessage:\n${data.get("message") || "Not provided"}`
  );
  note.textContent = "Your email app should open with the enquiry ready to send.";
  window.location.href = `mailto:hello@eventora.in?subject=${subject}&body=${body}`;
});
