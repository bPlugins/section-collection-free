import "./style.scss";

// Fade-in on page load and a small seal wobble on hover.
// 2.0.15: both are skipped for visitors who prefer reduced motion; the card is no longer left hidden if the
// page is printed or shown before the timer runs (the fade only starts once the card has been painted).
document.addEventListener("DOMContentLoaded", function () {
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cards = document.querySelectorAll(".wp-block-scmfaqs-money-back-guarantee-card");
  cards.forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    requestAnimationFrame(() =>
      setTimeout(() => {
        card.style.opacity = "";
        card.style.transform = "";
      }, 100)
    );
  });

  document.querySelectorAll(".wp-block-scmfaqs-money-back-guarantee-card .mbg-seal").forEach((seal) => {
    seal.style.transition = "transform 0.3s ease";
    seal.addEventListener("mouseenter", () => {
      seal.style.transform = "scale(1.1) rotate(5deg)";
    });
    seal.addEventListener("mouseleave", () => {
      seal.style.transform = "";
    });
  });
});
