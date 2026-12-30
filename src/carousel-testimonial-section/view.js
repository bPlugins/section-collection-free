import "./style.scss";
import { cssColor } from "../utils/cssSafe";
/**
 * Frontend script for the Testimonial Carousel block.
 * Handles navigation, autoplay, keyboard, and touch swipe interactions.
 * No React dependency — pure vanilla JavaScript.
 */

(function () {
  "use strict";

  function initCarousel(container) {
    var carousel = container.querySelector(".ttc-carousel-container");
    if (!carousel) {
      return;
    }
    // 2.1.3: set here, not in the saved HTML (WordPress removes these when an Author saves).
    carousel.setAttribute("aria-roledescription", "carousel");
    carousel.querySelectorAll(".ttc-card").forEach(function (card) {
      card.setAttribute("aria-roledescription", "slide");
    });
    carousel.querySelectorAll(".ttc-dot").forEach(function (dot, i) {
      dot.setAttribute("aria-selected", i === 0 ? "true" : "false");
    });

    var cards = carousel.querySelectorAll(".ttc-card");
    var dots = carousel.querySelectorAll(".ttc-dot");
    var prevBtn = carousel.querySelector(".ttc-nav-prev");
    var nextBtn = carousel.querySelector(".ttc-nav-next");

    if (cards.length < 1) {
      return;
    }

    // Tags and avatar letters sit on the accent colour with fixed white text, unreadable on light
    // accents (gold, sand…). Pick dark or white text from the actual background colour.
    carousel
      .querySelectorAll(".ttc-tag, .ttc-avatar-placeholder")
      .forEach(function (el) {
        var m = window
          .getComputedStyle(el)
          .backgroundColor.match(/[\d.]+/g);
        if (!m || m.length < 3) {
          return;
        }
        var lin = function (v) {
          v = v / 255;
          return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
        };
        var L = 0.2126 * lin(+m[0]) + 0.7152 * lin(+m[1]) + 0.0722 * lin(+m[2]);
        // white reads better only when it beats near-black on this background
        el.style.color = 1.05 / (L + 0.05) >= ((L + 0.05) / 0.05) * 0.8 ? "#ffffff" : "#1c1917";
      });

    // No autoplay for visitors who ask their system to reduce motion
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var autoplayEnabled =
      carousel.getAttribute("data-autoplay") === "true" && !reduceMotion;
    var speed = parseInt(carousel.getAttribute("data-speed"), 10) || 4;
    var transitionType = carousel.getAttribute("data-transition") || "fade";
    var currentIndex = 0;
    var autoplayTimer = null;
    var isAnimating = false;
    var touchStartX = 0;
    var touchEndX = 0;
    var isPaused = false;

    function showSlide(newIndex, direction) {
      if (isAnimating || newIndex === currentIndex) {
        return;
      }
      isAnimating = true;

      var currentCard = cards[currentIndex];
      var nextCard = cards[newIndex];

      if (transitionType === "slide") {
        var exitClass =
          direction === "next" ? "is-exiting-left" : "is-exiting-right";
        currentCard.classList.add(exitClass);
        currentCard.classList.remove("is-active");

        nextCard.style.transform =
          direction === "next" ? "translateX(60px)" : "translateX(-60px)";
        nextCard.style.opacity = "0";
        nextCard.classList.add("is-active");

        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            nextCard.style.transform = "translateX(0)";
            nextCard.style.opacity = "1";
          });
        });

        setTimeout(function () {
          currentCard.classList.remove(exitClass);
          currentCard.style.transform = "";
          currentCard.style.opacity = "";
          nextCard.style.transform = "";
          nextCard.style.opacity = "";
          isAnimating = false;
        }, 520);
      } else {
        currentCard.classList.remove("is-active");
        nextCard.classList.add("is-active");

        setTimeout(function () {
          isAnimating = false;
        }, 520);
      }

      updateDots(newIndex);
      currentIndex = newIndex;
    }

    function updateDots(index) {
      dots.forEach(function (dot, i) {
        var accent = cssColor( dot.getAttribute("data-accent") ) || "";
        if (i === index) {
          dot.classList.add("is-active");
          dot.setAttribute("aria-selected", "true");
          if (accent) {
            dot.style.background = accent;
          }
        } else {
          dot.classList.remove("is-active");
          dot.setAttribute("aria-selected", "false");
          dot.style.background = "";
        }
      });
    }

    function goNext() {
      var next = (currentIndex + 1) % cards.length;
      showSlide(next, "next");
    }

    function goPrev() {
      var prev = (currentIndex - 1 + cards.length) % cards.length;
      showSlide(prev, "prev");
    }

    function startAutoplay() {
      if (autoplayEnabled && cards.length > 1 && !isPaused) {
        stopAutoplay();
        autoplayTimer = setInterval(goNext, speed * 1000);
      }
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    // Nav buttons
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goNext();
        stopAutoplay();
        startAutoplay();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goPrev();
        stopAutoplay();
        startAutoplay();
      });
    }

    // Dot navigation
    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var index = parseInt(dot.getAttribute("data-index"), 10);
        var direction = index > currentIndex ? "next" : "prev";
        showSlide(index, direction);
        stopAutoplay();
        startAutoplay();
      });
    });

    // Pause on hover
    carousel.addEventListener("mouseenter", function () {
      isPaused = true;
      stopAutoplay();
    });

    carousel.addEventListener("mouseleave", function () {
      isPaused = false;
      startAutoplay();
    });

    // Pause while a keyboard user is inside the carousel (hover was the only pause before)
    container.addEventListener("focusin", function () {
      isPaused = true;
      stopAutoplay();
    });

    container.addEventListener("focusout", function (e) {
      if (!container.contains(e.relatedTarget)) {
        isPaused = false;
        startAutoplay();
      }
    });

    // Keyboard navigation
    container.setAttribute("tabindex", "0");
    container.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        goNext();
        stopAutoplay();
        startAutoplay();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goPrev();
        stopAutoplay();
        startAutoplay();
      }
    });

    // Touch swipe support
    carousel.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true },
    );

    carousel.addEventListener(
      "touchend",
      function (e) {
        touchEndX = e.changedTouches[0].screenX;
        var diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) {
            goNext();
          } else {
            goPrev();
          }
          stopAutoplay();
          startAutoplay();
        }
      },
      { passive: true },
    );

    // Focus handling for accessibility
    carousel.addEventListener("focusin", function () {
      isPaused = true;
      stopAutoplay();
    });

    carousel.addEventListener("focusout", function () {
      isPaused = false;
      startAutoplay();
    });

    // Initialize
    startAutoplay();
  }

  // Initialize all carousels on the page
  function init() {
    var blocks = document.querySelectorAll(
      ".wp-block-bpsc-carousel-testimonial-section",
    );
    blocks.forEach(initCarousel);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
