import { useState, useEffect, useRef } from "react";
import { updateData } from "../../utils/functions";
import { __ } from "@wordpress/i18n";
import { safeHref, cleanHtml } from '../../../utils/security';

// RichTextComponent is passed in by the editor only: importing @wordpress/block-editor here loaded the whole
// block editor on the front end for visitors.
const RecommendationSection = ({
  attributes,
  setAttributes,
  isBackend = false,
  RichTextComponent = null,
}) => {
  const { options: opts = {} } = attributes || {};
  // Auto-scroll: a setting now (it was always on), and off for visitors who ask their system to reduce motion
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const AUTO_SCROLL = opts.autoScroll !== false && !reduceMotion;
  const SPEED = 0.5;
  const NAV_STEP = 320;

  const { data = [], sectionHeading, options } = attributes || {};

  const [filtered, setFiltered] = useState(data);
  const [isPaused, setIsPaused] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");

  const trackRef = useRef(null);
  const animationFrameRef = useRef(null);
  const positionRef = useRef(0);
  // hover / keyboard focus hold the row still; arrow clicks must not resume it while either is active
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const resume = () => setIsPaused(hoverRef.current || focusRef.current);

  /* -------------------- SYNC DATA -------------------- */
  useEffect(() => {
    setFiltered(data);
    setActiveCategory("all");

    positionRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(0px)`;
    }
  }, [data]);

  /* -------------------- FILTER -------------------- */
  const categories = ["all", ...new Set(data.map((i) => i.category))];

  const handleFilter = (cat) => {
    setActiveCategory(cat);

    const newFiltered =
      cat === "all" ? data : data.filter((i) => i.category === cat);

    setFiltered(newFiltered);

    positionRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(0px)`;
    }
  };

  /* -------------------- NAVIGATION -------------------- */
  const move = (direction) => {
    setIsPaused(true);

    positionRef.current += direction * NAV_STEP;

    // keep the track inside its loop (Previous at the start used to scroll into empty space)
    if (trackRef.current && filtered.length > 2) {
      const loop = trackRef.current.scrollWidth / 2;
      if (positionRef.current > 0) positionRef.current -= loop;
      if (positionRef.current <= -loop) positionRef.current += loop;
    } else if (positionRef.current > 0 || filtered.length <= 2) {
      positionRef.current = Math.min(0, positionRef.current);
    }

    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${positionRef.current}px)`;
    }

    setTimeout(resume, 500);
  };

  /* -------------------- ANIMATION -------------------- */
  useEffect(() => {
    const animate = () => {
      if (AUTO_SCROLL && !isPaused && filtered.length > 2 && trackRef.current) {
        positionRef.current -= SPEED;

        if (Math.abs(positionRef.current) >= trackRef.current.scrollWidth / 2) {
          positionRef.current = 0;
        }

        trackRef.current.style.transform = `translateX(${positionRef.current}px)`;
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [isPaused, filtered]);

  /* -------------------- RENDER CARDS -------------------- */
  const renderCards = () => {
    if (filtered.length <= 2) {
      return filtered.map((item, index) => (
        <div key={index} className="card">
          <img src={item.image} alt={item.title} loading="lazy" />
          <div className="card-content">
            <div className="category">{item.category}</div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="card-footer">
              <span className="rating">⭐ {item.rating}</span>
              <a
                href={ safeHref( item?.btn?.link || "#" ) }
                target={options?.isNewTab ? "_blank" : "_self"}
                className="btn"
                rel={options?.isNewTab ? "noopener noreferrer" : undefined}
              >
                {item?.btn?.text || __("View", "section-collection")}
              </a>
            </div>
          </div>
        </div>
      ));
    }

    const duplicated = [...filtered, ...filtered];

    return duplicated.map((item, index) => (
      <div
        key={index}
        className="card"
        aria-hidden={index >= filtered.length ? true : undefined}
        inert={index >= filtered.length ? "" : undefined}
      >
        <img src={item.image} alt={item.title} loading="lazy" />
        <div className="card-content">
          <div className="category">{item.category}</div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="card-footer">
            <span className="rating">⭐ {item.rating}</span>
            <a
              href={ safeHref( item?.btn?.link || "#" ) }
              target={options?.isNewTab ? "_blank" : "_self"}
              className="btn"
              rel={options?.isNewTab ? "noopener noreferrer" : undefined}
            >
              {item?.btn?.text || __("View", "section-collection")}
            </a>
          </div>
        </div>
      </div>
    ));
  };

  /* -------------------- JSX -------------------- */
  return (
    <section className="bpsc-recommendation-section">
      {sectionHeading?.status &&
        (isBackend && RichTextComponent ? (
          <>
            <RichTextComponent
              tagName="h2"
              value={sectionHeading?.title}
              onChange={(value) =>
                setAttributes({
                  sectionHeading: updateData(sectionHeading, value, "title"),
                })
              }
              placeholder={__("title...", "section-collection")}
            />
            <RichTextComponent
              tagName="p"
              value={sectionHeading?.description}
              onChange={(value) =>
                setAttributes({
                  sectionHeading: updateData(
                    sectionHeading,
                    value,
                    "description",
                  ),
                })
              }
              placeholder={__("description...", "section-collection")}
            />
          </>
        ) : (
          <>
            <h2 dangerouslySetInnerHTML={{ __html: cleanHtml( sectionHeading?.title ) }} />
            <p
              dangerouslySetInnerHTML={{ __html: cleanHtml( sectionHeading?.description ) }}
            />
          </>
        ))}

      {/* FILTERS */}
      <div className="filters">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            aria-pressed={activeCategory === cat}
            onClick={() => handleFilter(cat)}
          >
            {cat === "all" ? __("All", "section-collection") : cat}
          </button>
        ))}
      </div>

      {/* SLIDER */}
      <div
        className="slider"
        onMouseEnter={() => { hoverRef.current = true; setIsPaused(true); }}
        onMouseLeave={() => { hoverRef.current = false; resume(); }}
        onFocus={() => { focusRef.current = true; setIsPaused(true); }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) { focusRef.current = false; resume(); }
        }}
      >
        {/* prefixed class names: themes with their own .nav rule moved both arrows to the left */}
        <button
          type="button"
          className="bpsc-rec-nav bpsc-rec-prev"
          aria-label={__("Previous", "section-collection")}
          onClick={() => move(1)}
        >
          ❮
        </button>

        <div
          ref={trackRef}
          className={`track ${filtered.length <= 2 ? "center-mode" : ""}`}
        >
          {renderCards()}
        </div>

        <button
          type="button"
          className="bpsc-rec-nav bpsc-rec-next"
          aria-label={__("Next", "section-collection")}
          onClick={() => move(-1)}
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default RecommendationSection;
