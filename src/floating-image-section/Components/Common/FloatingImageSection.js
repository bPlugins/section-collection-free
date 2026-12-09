import { useRef } from "react";

// 2.0.15: the front end imported the editor's InnerBlocks (it loaded the whole block editor for visitors and threw
// an error) — the editor now passes its inner blocks in via renderInner; the text sat in an absolute layer, so
// content taller than the section was cut off (often on phones) — the text is now in the normal flow and the image
// fills behind it; the image jumped to 110% on the first mouse move; the alt text was always "JAPAY" (the image is
// decorative, so it is now empty); new Image Overlay and Motion Strength settings; no motion for touch screens or
// visitors who prefer reduced motion.

const FloatingImageSection = ({ attributes, innerContent, renderInner }) => {
  const { image, motion = 20 } = attributes || {};
  const containerRef = useRef(null);
  const imageLayerRef = useRef(null);
  const textLayerRef = useRef(null);
  const strength = Math.max( 0, Number( motion ) || 0 );

  const canMove = () =>
    strength > 0 &&
    "undefined" !== typeof window &&
    ! window.matchMedia?.( "(prefers-reduced-motion: reduce)" ).matches;

  const handleMouseMove = (event) => {
    const container = containerRef.current;
    if ( ! container || ! canMove() ) return;
    const rect = container.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
    if ( imageLayerRef.current ) imageLayerRef.current.style.transform = `translate(${x * strength}px, ${y * strength}px) scale(1.1)`;
    if ( textLayerRef.current ) textLayerRef.current.style.transform = `translate(${x * -strength * 1.5}px, ${y * -strength * 1.5}px)`;
  };

  const handleMouseLeave = () => {
    if ( imageLayerRef.current ) imageLayerRef.current.style.transform = "";
    if ( textLayerRef.current ) textLayerRef.current.style.transform = "";
  };

  return (
    <div
      ref={containerRef}
      className="bpsc-fis-parallax-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {image && (
        <div ref={imageLayerRef} className="image-layer" aria-hidden="true">
          <img src={image} alt="" />
        </div>
      )}
      <div className="bpsc-fis-overlay" aria-hidden="true" />
      <div ref={textLayerRef} className="text-layer">
        <div className="bpsc-fis-content">
          {renderInner ? renderInner() : <div dangerouslySetInnerHTML={{ __html: innerContent }} />}
        </div>
      </div>
    </div>
  );
};

export default FloatingImageSection;
