import { useEffect, useRef, useCallback } from 'react';
import { updateData } from '../../utils/functions';
import { __ } from "@wordpress/i18n";
import { clean } from "../../../utils/RichTextLite";
// RichTextComponent is passed in by the editor only: importing @wordpress/block-editor here loaded the whole
// block editor on the front end for visitors.
const StorytellingSection = ({attributes, setAttributes, isBackend = false, RichTextComponent = null}) => {
  const rootRef = useRef(null);
  // no parallax / mouse drift for visitors who ask their system to reduce motion
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cardsRef = useRef([]);
  const parallaxImagesRef = useRef([]);
  const ticking = useRef(false);
  const mouseX = useRef(0);
  const observerRef = useRef(null);
  const { storyData, heading, options } = attributes || [];

  

  // Update parallax effect for all images
  const updateParallax = useCallback(() => {
    if (reduceMotion) return;
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;

    parallaxImagesRef.current.forEach((img) => {
      if (!img) return;
      const card = img.closest('.story-card');
      if (!card) return;

      const cardRect = card.getBoundingClientRect();
      const cardTop = cardRect.top + scrollY;
      const cardHeight = cardRect.height;
      const windowCenter = scrollY + viewportHeight / 2;
      const cardCenter = cardTop + cardHeight / 2;
      const distanceFromCenter = (cardCenter - windowCenter) / (viewportHeight * 0.8);

      let shiftFactor = Math.min(0.2, Math.max(-0.2, distanceFromCenter * 0.6));

      const docHeight = document.documentElement.scrollHeight - viewportHeight;
      const scrollPercent = docHeight > 0 ? scrollY / docHeight : 0;
      shiftFactor += (scrollPercent - 0.5) * 0.08;

      const moveY = shiftFactor * 20;

      if (card.classList.contains('active')) {
        img.style.transform = `translateY(${moveY}%) scale(1.02)`;
        img.style.transition = 'transform 0.2s cubic-bezier(0.2, 0.9, 0.4, 1.1)';
      } else {
        img.style.transform = `translateY(${moveY}%)`;
        img.style.transition = 'transform 0.1s linear';
      }
    });
  }, []);

  // Handle scroll with requestAnimationFrame
  const handleScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(() => {
        updateParallax();
        ticking.current = false;
      });
      ticking.current = true;
    }
  }, [updateParallax]);

  // Handle resize
  const handleResize = useCallback(() => {
    updateParallax();
  }, [updateParallax]);

  // Handle mousemove for horizontal parallax on active card
  const handleMouseMove = useCallback((e) => {
    if (reduceMotion) return;
    mouseX.current = (e.clientX / window.innerWidth) - 0.5;
    const activeCard = rootRef.current?.querySelector('.story-card.active');
    if (activeCard) {
      const activeImg = activeCard.querySelector('.parallax-image');
      if (activeImg) {
        const currentTransform = activeImg.style.transform;
        const verticalMatch = currentTransform.match(/translateY\(([-\d.]+)%\)/);
        const verticalShift = verticalMatch ? verticalMatch[1] : '0';
        const hasScale = currentTransform.includes('scale');
        if (hasScale) {
          activeImg.style.transform = `translateY(${verticalShift}%) translateX(${mouseX.current * 14}px) scale(1.02)`;
        } else {
          activeImg.style.transform = `translateY(${verticalShift}%) translateX(${mouseX.current * 14}px)`;
        }
      }
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    parallaxImagesRef.current.forEach(img => {
      if (img) {
        const currentTransform = img.style.transform;
        const verticalMatch = currentTransform.match(/translateY\(([-\d.]+)%\)/);
        if (verticalMatch) {
          img.style.transform = `translateY(${verticalMatch[1]}%)`;
        }
      }
    });
  }, []);

  // Setup Intersection Observer for active card state
  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const card = entry.target;
        if (entry.isIntersecting) {
          card.classList.add('active');
        } else {
          card.classList.remove('active');
        }
      });
    }, { threshold: 0.4, rootMargin: "0px 0px -15% 0px" });

    cardsRef.current.forEach(card => {
      if (card) observerRef.current.observe(card);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Setup scroll and resize listeners
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Initial parallax update
    updateParallax();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [handleScroll, handleResize, handleMouseMove, handleMouseLeave, updateParallax]);

  // Smooth card entrance animation
  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        setTimeout(() => {
          card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, i * 150);
      }
    });
  }, []);

  // Preload images
  useEffect(() => {
    parallaxImagesRef.current.forEach(img => {
      if (img) {
        if (img.complete) {
          img.classList.add('loaded');
        } else {
          img.addEventListener('load', () => {
            img.classList.add('loaded');
            updateParallax();
          });
        }
      }
    });
  }, [updateParallax]);

  return (
    <div className="bpsc-storytelling-section" ref={rootRef}>
      {heading?.status && (
        <section className="hero">
          {isBackend && RichTextComponent ? (
            <>
              <RichTextComponent
                tagName="h2"
                value={heading?.title}
                onChange={(value) =>
                  setAttributes({
                    heading: updateData(heading, value, "title"),
                  })
                }
                placeholder={__("title...", "section-collection")}
              />
              <RichTextComponent
                tagName="p"
                value={heading?.description}
                onChange={(value) =>
                  setAttributes({
                    heading: updateData(heading, value, "description"),
                  })
                }
                placeholder={__("description...", "section-collection")}
              />
            </>
          ) : (
            <>
              <h2 dangerouslySetInnerHTML={{ __html: clean( heading?.title ) }} />
              <p dangerouslySetInnerHTML={{ __html: clean( heading?.description ) }} />
            </>
          )}
          {options?.isDownArrow && <div className="scroll-indicator" aria-hidden="true">↓</div>}
        </section>
      )}

      <div className="story-container">
        <div className="story-grid">
          {storyData.map((story, index) => (
            <div
              key={index}
              className="story-card"
              data-index={index}
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="story-text">
                <div className="chapter-meta">{story.chapter}</div>
                <h3>{story.title}</h3>
                <p className="story-description">{story.description}</p>
                <p className="quote">{story.quote}</p>
              </div>
              <div className="story-media">
                <img
                  className="parallax-image"
                  src={story.imageUrl}
                  alt={story.alt}
                  loading="lazy"
                  ref={(el) => (parallaxImagesRef.current[index] = el)}
                />
                {story.overlay && (
                  <div className="image-overlay">{story.overlay}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StorytellingSection;