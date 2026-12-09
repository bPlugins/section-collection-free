import { useState, useEffect, useRef } from "react";
import { __ } from "@wordpress/i18n";

/*
 * Video Showcase — a thumbnail with a play button that opens the video in a pop-up.
 *
 * 2.0.15 fixes: the close button was clipped out of view and Escape did nothing (the pop-up could only be
 * closed by clicking the dark area); the pop-up sat under sticky site headers; any URL that was not a bare
 * .mp4/.webm/.ogg (a query string, a YouTube link…) showed visitors a browser alert(); YouTube and Vimeo
 * links now play in the pop-up; the thumbnail is a real button for keyboard users.
 */

// YouTube / Vimeo link → embed URL; anything else is played with <video>
const embedUrl = (url) => {
  const u = String(url || "");
  const yt = u.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1`;
  return "";
};

const VideoShowcaseSection = ({ attributes, isBackend = false }) => {
  const { sectionHeader, data } = attributes || {};
  const { videoURL, thumbnail } = data || {};

  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef(null);
  const triggerRef = useRef(null);
  const embed = embedUrl(videoURL);

  const openModal = () => {
    if (!videoURL || isBackend) return;
    setIsOpen(true);
  };
  const closeModal = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const title = sectionHeader?.title || "";

  return (
    <>
      <section className="bp-sc-video-section">
        {sectionHeader?.status && (
          <div className="section-header">
            <h2>{sectionHeader?.title}</h2>
            <p>{sectionHeader?.description}</p>
          </div>
        )}

        <button
          type="button"
          className="video-container"
          ref={triggerRef}
          onClick={openModal}
          aria-haspopup="dialog"
          aria-label={title ? `${__("Play video:", "section-collection")} ${title}` : __("Play video", "section-collection")}
        >
          {thumbnail && <img src={thumbnail} alt="" loading="lazy" />}
          <span className="play-button" aria-hidden="true"></span>
        </button>
      </section>

      <div
        className={`video-modal ${isOpen ? "active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || __("Video", "section-collection")}
        aria-hidden={!isOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeModal();
        }}
      >
        <div className="video-modal-box">
          <button
            type="button"
            className="close-btn"
            ref={closeRef}
            onClick={closeModal}
            aria-label={__("Close video", "section-collection")}
          >
            &times;
          </button>
          <div className="video-modal-content">
            {isOpen && videoURL && (embed ? (
              <iframe
                src={embed}
                title={title || __("Video", "section-collection")}
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={videoURL} controls autoPlay playsInline />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default VideoShowcaseSection;
