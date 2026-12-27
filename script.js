const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const resumeTrigger = document.querySelector("#resume-trigger");
const resumeOverlay = document.querySelector("#resume-overlay");
const resumeClose = document.querySelector("#resume-close");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  nav.classList.toggle("is-open", !isOpen);
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }
});

function closeResumePreview() {
  resumeOverlay.hidden = true;
  resumeTrigger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  resumeTrigger.focus();
}

resumeTrigger.addEventListener("click", () => {
  resumeOverlay.hidden = false;
  resumeTrigger.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  resumeClose.focus();
});

resumeClose.addEventListener("click", closeResumePreview);
resumeOverlay.querySelector(".resume-backdrop").addEventListener("click", closeResumePreview);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !resumeOverlay.hidden) closeResumePreview();
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = encodeURIComponent(`Consultation enquiry from ${data.get("name")}`);
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );
  const hint = document.querySelector("#form-hint");
  hint.textContent = "Your email app is opening with your message addressed to Sky Kernel Services. Your details have not been stored.";
  window.location.href = `mailto:skykernelservices@gmail.com?subject=${subject}&body=${body}`;
});
