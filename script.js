const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");

navToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelector(".breaking-close")?.addEventListener("click", () => {
  document.querySelector(".ad-hero")?.classList.add("is-hidden");
  document.querySelector(".breaking-bar")?.classList.add("is-hidden");
});

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    const wasOpen = item.classList.contains("active");
    document.querySelectorAll(".faq-item").forEach((button) => {
      button.classList.remove("active");
      button.querySelector("b").textContent = "⌄";
    });

    if (!wasOpen) {
      item.classList.add("active");
      item.querySelector("b").textContent = "⌃";
    }
  });
});

const wireTrack = document.querySelector("[data-wire-track]");
document.querySelector("[data-wire-prev]")?.addEventListener("click", () => {
  wireTrack?.scrollBy({ left: -220, behavior: "smooth" });
});

document.querySelector("[data-wire-next]")?.addEventListener("click", () => {
  wireTrack?.scrollBy({ left: 220, behavior: "smooth" });
});

document.querySelectorAll(".commodity-tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    button.parentElement.querySelectorAll("button").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
  });
});
