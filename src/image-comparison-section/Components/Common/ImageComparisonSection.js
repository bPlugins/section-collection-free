import React, { useEffect, useRef } from "react";
import { __, sprintf } from "@wordpress/i18n";

// "Before effect": make the before image from the after photo (or tone a separate before image)
const BEFORE_FILTERS = {
  grayscale: "grayscale(1)",
  sepia: "sepia(0.85) contrast(0.95)",
  blur: "blur(6px)",
  dark: "brightness(0.32) saturate(0.8)",
  faded: "saturate(0.15) contrast(0.7) brightness(1.2)",
};

// const DEFAULT_CARDS = [
//   {
//     id: "card-1",
//     beforeSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1500530855697-b586d89ba3.webp",
//     afterSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp",
//     beforeAlt: "Before",
//     afterAlt: "After",
//     title: "Detail Cleanup",
//     text: "Multiple sliders on one page are supported.",
//     initialValue: 50,
//     leftLabel: "Before",
//     rightLabel: "After",
//   },
//   {
//     id: "card-2",
//     beforeSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1500530855697-b586d89ba3.webp",
//     afterSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp",
//     beforeAlt: "Before",
//     afterAlt: "After",
//     title: "Detail Cleanup",
//     text: "Multiple sliders on one page are supported.",
//     initialValue: 50,
//     leftLabel: "Before",
//     rightLabel: "After",
//   },
//   {
//     id: "card-3",
//     beforeSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1500530855697-b586d89ba3.webp",
//     afterSrc:
//       "bpsc-asset:images/defaults/unsplash-photo-1501785888041-af3ef285b4.webp",
//     beforeAlt: "Before",
//     afterAlt: "After",
//     title: "Detail Cleanup",
//     text: "Multiple sliders on one page are supported.",
//     initialValue: 50,
//     leftLabel: "Before",
//     rightLabel: "After",
//   },
// ];

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function setPosition(frame, percent) {
  const overlay = frame.querySelector("[data-sjib-overlay]");
  const handle = frame.querySelector("[data-sjib-handle]");
  const range = frame.querySelector("[data-sjib-range]");
  if (!overlay || !handle || !range) return;

  const p = clamp(Number(percent), 0, 100);

  // Clip the overlay instead of resizing it (no shrinking)
  overlay.style.clipPath = `inset(0 ${100 - p}% 0 0)`;

  handle.style.left = `${p}%`;
  range.value = String(p);
  range.setAttribute("aria-valuetext", `${Math.round(p)}%`);
}

function initCompare(frame) {
  const range = frame.querySelector("[data-sjib-range]");
  if (!range) return;

  setPosition(frame, range.value || 50);

  const onInput = () => setPosition(frame, range.value);
  range.addEventListener("input", onInput);

  let isDown = false;

  const updateFromClientX = (clientX) => {
    const rect = frame.getBoundingClientRect();
    const x = clamp(clientX - rect.left, 0, rect.width);
    const percent = (x / rect.width) * 100;
    setPosition(frame, percent);
  };

  const onPointerDown = (e) => {
    isDown = true;
    frame.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!isDown) return;
    updateFromClientX(e.clientX);
  };

  const stop = (e) => {
    if (!isDown) return;
    isDown = false;
    try {
      frame.releasePointerCapture?.(e.pointerId);
    } catch (_) {
      // ignore
    }
  };

  frame.addEventListener("pointerdown", onPointerDown);
  frame.addEventListener("pointermove", onPointerMove);
  frame.addEventListener("pointerup", stop);
  frame.addEventListener("pointercancel", stop);
  frame.addEventListener("pointerleave", stop);

  // cleanup
  return () => {
    range.removeEventListener("input", onInput);
    frame.removeEventListener("pointerdown", onPointerDown);
    frame.removeEventListener("pointermove", onPointerMove);
    frame.removeEventListener("pointerup", stop);
    frame.removeEventListener("pointercancel", stop);
    frame.removeEventListener("pointerleave", stop);
  };
}

const ImageComparisonSection = ({
 attributes
}) => {
  const {sectionHeader, cards} = attributes 
  const framesRef = useRef([]);

  useEffect(() => {
    const cleanups = framesRef.current
      .filter(Boolean)
      .map((frame) => initCompare(frame))
      .filter(Boolean);

    // Re-apply initial positions (useful after CSS/layout loads)
    framesRef.current.forEach((frame) => {
      if (!frame) return;
      const range = frame.querySelector("[data-sjib-range]");
      setPosition(frame, range?.value ?? 50);
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [cards]);

  return (
    <section className="sjib-compare-section" aria-label={__("Image comparison", "section-collection")}>
      <div className="sjib-compare-container">
        {sectionHeader?.status && (
          <div className="sjib-compare-header">
            <h2 className="sjib-compare-title">{sectionHeader?.title}</h2>
            <p className="sjib-compare-subtitle">
              {sectionHeader?.description}
            </p>
          </div>
        )}

        <div className="sjib-compare-grid">
          {cards.map((card, idx) => (
            <article className="sjib-compare-card" key={card.id ?? idx}>
              <div
                className="sjib-compare-frame"
                data-sjib-compare
                ref={(el) => {
                  framesRef.current[idx] = el;
                }}
              >
                {/* BEFORE (base) */}
                <img
                  className="sjib-compare-img sjib-compare-img--base"
                  src={card.afterSrc}
                  /* translators: %s: card title */
                  alt={card.title ? sprintf(__("%s, after", "section-collection"), card.title) : __("After", "section-collection")}
                  loading="lazy"
                />

                {/* AFTER (overlay clipped, not resized) */}
                <div className="sjib-compare-overlay" data-sjib-overlay>
                  <img
                    className="sjib-compare-img sjib-compare-img--overlay"
                    src={card.beforeSrc || card.afterSrc}
                    /* translators: %s: card title */
                    alt={card.title ? sprintf(__("%s, before", "section-collection"), card.title) : __("Before", "section-collection")}
                    loading="lazy"
                    style={BEFORE_FILTERS[card.beforeEffect] ? { filter: BEFORE_FILTERS[card.beforeEffect] } : undefined}
                  />
                </div>

                <div className="sjib-compare-label sjib-compare-label--left">
                  {card.leftLabel ?? __("Before", "section-collection")}
                </div>
                <div className="sjib-compare-label sjib-compare-label--right">
                  {card.rightLabel ?? __("After", "section-collection")}
                </div>

                {/* Accessible slider */}
                <input
                  className="sjib-compare-range"
                  type="range"
                  min="0"
                  max="100"
                  defaultValue={card.initialValue ?? 50}
                  aria-label={card.title ? sprintf(__("Compare before and after: %s", "section-collection"), card.title) : __("Compare before and after", "section-collection")}
                  data-sjib-range
                />

                {/* Visual handle */}
                <div
                  className="sjib-compare-handle"
                  aria-hidden="true"
                  data-sjib-handle
                >
                  <span className="sjib-compare-handle-line" />
                  <span className="sjib-compare-handle-knob">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M10 7L5 12L10 17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 7L19 12L14 17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>

              <div className="sjib-compare-caption">
                <h3 className="sjib-compare-caption-title">{card.title}</h3>
                <p className="sjib-compare-caption-text">{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageComparisonSection;

