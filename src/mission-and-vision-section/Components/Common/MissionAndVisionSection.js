import { useEffect, useRef } from "react";
import { safeHref } from '../../../utils/security';

// 2.0.15: cards set to "#" (the default) were links that jumped to the top of the page — a card is now a link
// only when it has a real URL; every block printed the same id="mission-vision" (duplicate ids on a page with
// two of them).

const hasUrl = ( url ) => {
  const u = String( url || "" ).trim();
  return !! u && u !== "#";
};

const MissionAndVisionSection = ({ attributes }) => {
  const { cardsData = [], options, sectionHeader } = attributes || {};
  const cardsRef = useRef([]);

  useEffect(() => {
    if ( "undefined" === typeof IntersectionObserver ) {
      cardsRef.current.forEach( ( card ) => card?.classList.add( "visible" ) );
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve( entry.target );
          }
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [ cardsData.length ]);

  return (
    <section className="mv-section">
      <div className="mv-container">
        {sectionHeader?.status && (
          <header className="mv-header">
            <h2>{sectionHeader?.title}</h2>
            {sectionHeader?.description?.trim() && <p>{ sectionHeader.description.trim() }</p>}
          </header>
        )}

        <div className="mv-grid">
          {cardsData.map((card, index) => {
            const inner = (
              <>
                {card.icon && <div className="mv-icon" aria-hidden="true">{card.icon}</div>}
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </>
            );
            return (
              <article
                key={index}
                className="mv-card"
                ref={(el) => (cardsRef.current[index] = el)}
              >
                {card.isClickAble && hasUrl( card.url ) ? (
                  <a
                    className="mv-card-link"
                    href={ safeHref( card.url ) }
                    target={options?.isNewTab ? "_blank" : undefined}
                    rel={options?.isNewTab ? "noopener noreferrer" : undefined}
                  >
                    {inner}
                  </a>
                ) : inner}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionAndVisionSection;
