import i18n from '../../../utils/editorText';
import { useState, useEffect, useRef, useCallback } from "react";
import { safeHref } from '../../../utils/security';

const FloatingCTASection = ({
  savePosition = true,
  onClaim = null,
  isBackend = false,
  attributes, // NEW PROP: if true, component acts as static section (no drag, no floating)
  blockId = "",
}) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isHiddenByScroll, setIsHiddenByScroll] = useState(false);

  const wrapperRef = useRef(null);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, elementX: 0, elementY: 0 });
  const lastScrollTopRef = useRef(0);
  const initialPosSet = useRef(false);
  const animationFrameRef = useRef(null);
  const { data, initialPosition = "bottom-right", autoHideOnScroll = true, displayMode = "floating" } = attributes;
  // Saved drag position is per page + block (one shared key moved every CTA on the site to the same spot)
  const storageKey = `floating_cta_position:${ typeof window !== "undefined" ? window.location.pathname : "" }:${ blockId }`;
  const { dealTitle , discountText, buttonText, description, buttonLink} = data;

  // "Inline in page" display: a banner in the content flow (no floating, no drag); ✕ closes it
  if (!isBackend && displayMode === "inline") {
    if (isMinimized) return null;
    return (
      <div className="bpsc-fcs floating-cta-static is-inline">
        <div className="cta-banner-static">
          <div className="cta-content">
            <div className="cta-text">
              <h3> {dealTitle}
                {discountText && <span className="badge-discount">{discountText}</span>}
              </h3>
              <p>{description}</p>
            </div>
            <div className="cta-actions">
              <a href={ safeHref( buttonLink ) } className="cta-button">
                <span>{buttonText}</span>
              </a>
              <button className="cta-minimize" onClick={() => setIsMinimized(true)} aria-label={ i18n.__( 'Close', 'section-collection' ) }>
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If isBackend is true, component renders as static inline section
  if (isBackend) {
    return (
      <div className="bpsc-fcs floating-cta-static">
        <div className="cta-banner-static">
          <div className="cta-content">
            <div className="cta-text">
              <h3> {dealTitle}
                <span className="badge-discount">{discountText}</span>
              </h3>
              <p>{description}</p>
            </div>

            <div className="cta-actions">
              <button className="cta-button" onClick={() => {}}>
                <span>{buttonText}</span>
              </button>

              <button
                className="cta-minimize"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={ i18n.__( 'Minimize', 'section-collection' ) }
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Load saved position
  const loadSavedPosition = useCallback(() => {
    if (!savePosition) return false;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && wrapperRef.current) {
        const { x, y } = JSON.parse(saved);
        if (x !== null && y !== null) {
          wrapperRef.current.style.position = "fixed";
          wrapperRef.current.style.left = `${x}px`;
          wrapperRef.current.style.top = `${y}px`;
          wrapperRef.current.style.right = "auto";
          wrapperRef.current.style.bottom = "auto";
          return true;
        }
      }
    } catch (e) {
      return e;
    }
    return false;
  }, [savePosition, storageKey]);

  // Save current position
  const saveCurrentPosition = useCallback(() => {
    if (!savePosition || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    localStorage.setItem(
      storageKey,
      JSON.stringify({ x: rect.left, y: rect.top }),
    );
  }, [savePosition, storageKey]);

  // Reset to default position
  const resetToDefaultPosition = useCallback(() => {
    if (!wrapperRef.current) return;
    const wrapper = wrapperRef.current;
    wrapper.style.position = "fixed";

    switch (initialPosition) {
      case "top-left":
        wrapper.style.left = "20px";
        wrapper.style.top = "20px";
        wrapper.style.right = "auto";
        wrapper.style.bottom = "auto";
        break;
      case "top-right":
        wrapper.style.left = "auto";
        wrapper.style.top = "20px";
        wrapper.style.right = "20px";
        wrapper.style.bottom = "auto";
        break;
      case "bottom-left":
        wrapper.style.left = "20px";
        wrapper.style.top = "auto";
        wrapper.style.right = "auto";
        wrapper.style.bottom = "20px";
        break;
      case "bottom-right":
      default:
        wrapper.style.left = "auto";
        wrapper.style.top = "auto";
        wrapper.style.right = "20px";
        wrapper.style.bottom = "20px";
        break;
    }
  }, [initialPosition]);

  // Initialize position
  useEffect(() => {
    if (!initialPosSet.current && wrapperRef.current) {
      const hasSaved = loadSavedPosition();
      if (!hasSaved) {
        resetToDefaultPosition();
      }
      initialPosSet.current = true;
    }
  }, [loadSavedPosition, resetToDefaultPosition]);



  // Drag move handler
  const handleDragMove = useCallback((e) => {
    if (!isDraggingRef.current || !wrapperRef.current) return;

    e.preventDefault();

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      if (!isDraggingRef.current || !wrapperRef.current) return;

      let clientX, clientY;
      if (e.type === "mousemove") {
        clientX = e.clientX;
        clientY = e.clientY;
      } else if (e.type === "touchmove" && e.touches[0]) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        return;
      }

      let newLeft =
        dragStartRef.current.elementX + (clientX - dragStartRef.current.x);
      let newTop =
        dragStartRef.current.elementY + (clientY - dragStartRef.current.y);

      const wrapperWidth = wrapperRef.current.offsetWidth;
      const wrapperHeight = wrapperRef.current.offsetHeight;
      const maxX = window.innerWidth - wrapperWidth - 10;
      const maxY = window.innerHeight - wrapperHeight - 10;

      newLeft = Math.min(Math.max(newLeft, 10), maxX);
      newTop = Math.min(Math.max(newTop, 10), maxY);

      wrapperRef.current.style.left = `${newLeft}px`;
      wrapperRef.current.style.top = `${newTop}px`;
      wrapperRef.current.style.right = "auto";
      wrapperRef.current.style.bottom = "auto";
    });
  }, []);

  // Drag end handler
  const handleDragEnd = useCallback(() => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;

      if (wrapperRef.current) {
        wrapperRef.current.style.cursor = "";
        wrapperRef.current.classList.remove("dragging");
      }

      document.body.style.userSelect = "";
      document.body.style.cursor = "";

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }

      saveCurrentPosition();
    }
  }, [saveCurrentPosition]);

  // Drag start handler
  const handleDragStart = useCallback((e) => {
    if (
      e.target.closest(".cta-button") ||
      e.target.closest(".cta-minimize") ||
      e.target.closest(".cta-restore")
    ) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const rect = wrapperRef.current.getBoundingClientRect();

    let clientX, clientY;
    if (e.type === "mousedown") {
      clientX = e.clientX;
      clientY = e.clientY;
    } else if (e.type === "touchstart" && e.touches[0]) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      return;
    }

    dragStartRef.current = {
      x: clientX,
      y: clientY,
      elementX: rect.left,
      elementY: rect.top,
    };

    if (
      wrapperRef.current.style.right !== "auto" ||
      wrapperRef.current.style.bottom !== "auto"
    ) {
      wrapperRef.current.style.left = `${rect.left}px`;
      wrapperRef.current.style.top = `${rect.top}px`;
      wrapperRef.current.style.right = "auto";
      wrapperRef.current.style.bottom = "auto";
    }

    isDraggingRef.current = true;

    wrapperRef.current.style.cursor = "grabbing";
    wrapperRef.current.classList.add("dragging");
    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";
  }, []);

  // Set up drag event listeners (only when not isBackend)
  useEffect(() => {
    if (isBackend) return;

    const banner = wrapperRef.current?.querySelector(".cta-banner");
    if (!banner) return;

    const handleMouseMove = (e) => {
      if (isDraggingRef.current) {
        handleDragMove(e);
      }
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        handleDragEnd();
      }
    };

    const handleTouchMove = (e) => {
      if (isDraggingRef.current) {
        e.preventDefault();
        handleDragMove(e);
      }
    };

    const handleTouchEnd = (e) => {
      if (isDraggingRef.current) {
        e.preventDefault();
        handleDragEnd();
      }
    };

    banner.addEventListener("mousedown", handleDragStart);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    banner.addEventListener("touchstart", handleDragStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });
    window.addEventListener("touchend", handleTouchEnd);
    window.addEventListener("touchcancel", handleTouchEnd);

    return () => {
      banner.removeEventListener("mousedown", handleDragStart);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);

      banner.removeEventListener("touchstart", handleDragStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("touchcancel", handleTouchEnd);

      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isBackend, handleDragStart, handleDragMove, handleDragEnd]);

  // Confetti effect
  const triggerConfetti = useCallback(() => {
    const colors = [
      "#ff6b6b",
      "#4ecdc4",
      "#45b7d1",
      "#96ceb4",
      "#ffeaa7",
      "#dfe6e9",
    ];
    const emojis = ["🎉", "✨", "⚡", "🔥", "💎", "🚀", "⭐", "💫"];

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div");
      const isEmoji = Math.random() > 0.5;
      particle.innerHTML = isEmoji
        ? emojis[Math.floor(Math.random() * emojis.length)]
        : "";

      if (!isEmoji) {
        particle.style.width = "8px";
        particle.style.height = "8px";
        particle.style.backgroundColor =
          colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = "50%";
      }

      particle.style.position = "fixed";
      particle.style.left = `${Math.random() * window.innerWidth}px`;
      particle.style.top = `${window.innerHeight - 100}px`;
      particle.style.fontSize = "1.5rem";
      particle.style.pointerEvents = "none";
      particle.style.zIndex = "99999";
      particle.style.opacity = "1";
      particle.style.transition = "all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)";

      document.body.appendChild(particle);

      requestAnimationFrame(() => {
        const angle = ((Math.random() - 0.5) * Math.PI) / 2;
        const force = 200 + Math.random() * 150;
        const vx = Math.sin(angle) * force;
        const vy = -Math.cos(angle) * force - 100;
        particle.style.transform = `translate(${vx}px, ${vy}px)`;
        particle.style.opacity = "0";
      });

      setTimeout(() => particle.remove(), 1000);
    }
  }, []);

  // Handle CTA click
  const handleClaimClick = useCallback(
    (e) => {
      e.stopPropagation();
    },
    [onClaim, triggerConfetti],
  );

  // Scroll handler (only when not isBackend)
  useEffect(() => {
    if (isBackend || !autoHideOnScroll) return;

    const handleScroll = () => {
      if (isMinimized || isDraggingRef.current) return;

      const currentScroll =
        window.pageYOffset || document.documentElement.scrollTop;
      const scrollDiff = Math.abs(currentScroll - lastScrollTopRef.current);

      if (scrollDiff < 10) return;

      if (currentScroll > lastScrollTopRef.current && currentScroll > 150) {
        if (!isHiddenByScroll && wrapperRef.current) {
          setIsHiddenByScroll(true);
          wrapperRef.current.classList.add("hide-cta");
          wrapperRef.current.classList.remove("show-cta");
        }
      } else if (currentScroll < lastScrollTopRef.current) {
        if (isHiddenByScroll && wrapperRef.current) {
          setIsHiddenByScroll(false);
          wrapperRef.current.classList.remove("hide-cta");
          wrapperRef.current.classList.add("show-cta");
          setTimeout(() => {
            if (wrapperRef.current)
              wrapperRef.current.classList.remove("show-cta");
          }, 500);
        }
      }

      lastScrollTopRef.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isBackend, autoHideOnScroll, isHiddenByScroll, isMinimized]);

  // Resize handler (only when not isBackend)
  useEffect(() => {
    if (isBackend) return;

    const handleResize = () => {
      if (!wrapperRef.current || isDraggingRef.current) return;

      const rect = wrapperRef.current.getBoundingClientRect();
      const wrapper = wrapperRef.current;

      if (rect.right > window.innerWidth) {
        const newLeft = window.innerWidth - wrapper.offsetWidth - 10;
        wrapper.style.left = `${newLeft}px`;
        saveCurrentPosition();
      }

      if (rect.bottom > window.innerHeight) {
        const newTop = window.innerHeight - wrapper.offsetHeight - 10;
        wrapper.style.top = `${newTop}px`;
        saveCurrentPosition();
      }

      if (rect.left < 0) {
        wrapper.style.left = "10px";
        saveCurrentPosition();
      }

      if (rect.top < 0) {
        wrapper.style.top = "10px";
        saveCurrentPosition();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isBackend, saveCurrentPosition]);

  // Minimize/Restore
  const minimizeBanner = useCallback(
    (e) => {
      e.stopPropagation();
      setIsMinimized(true);
    },
    [],
  );

  // Banner click handler for restore
  const handleBannerClick = useCallback(
    (e) => {
      isMinimized &&
        !e.target.closest(".cta-restore") &&
        !e.target.closest(".cta-button");
    },
    [isMinimized],
  );

  return (
    <div
      className={`bpsc-fcs floating-cta-wrapper ${isMinimized ? "minimized" : ""}`}
      ref={wrapperRef}
      data-position={initialPosition}
    >
      <div className="cta-banner" onClick={handleBannerClick}>
        <div className="cta-content">
          <div className="cta-text">
            <h3>{dealTitle}
              <span className="badge-discount">{discountText}</span>
            </h3>
            <p>{description}</p>
          </div>

          <div className="cta-actions">
            <a href={ safeHref( buttonLink ) } className="cta-button" onClick={handleClaimClick}>
              <span>{buttonText}</span>
            </a>

            <button
              className="cta-minimize"
              onClick={minimizeBanner}
              aria-label={ i18n.__( 'Close', 'section-collection' ) }
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingCTASection;
