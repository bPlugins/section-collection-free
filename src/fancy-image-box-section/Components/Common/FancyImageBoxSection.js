import { safeHref } from '../../../utils/security';

// 2.0.15: with "click cards" on, a card without a URL linked to "#" — it is now a plain card; one shared card body
// instead of two copies; new Image Shape setting (the image was always 5:4).

const FancyImageBoxSection = ({ attributes }) => {
  const { cards = [], options = {} } = attributes || {};
  return (
    <section className="fancy-section">
      <div className="container">
        <div className="fancy-grid">
          {cards.map((card, index) => {
            const url = String( card?.url || "" ).trim();
            const body = (
              <>
                <div className="fancy-card-imgWrapper">
                  <figure className="fancy-card-figure" style={{ backgroundImage: card?.image ? `url(${ JSON.stringify( String( card.image ) ) })` : undefined }} />
                </div>
                <div className="fancy-card-overlay" aria-hidden="true"></div>
                <div className="fancy-card-content">
                  {card?.tag && <span className="fancy-card-tag">{card.tag}</span>}
                  <h2 className="fancy-card-title">{card?.title}</h2>
                </div>
              </>
            );
            return (
              <div className="fancy-card" key={index}>
                {options?.isCardsClick && url && url !== "#" ? (
                  <a
                    className="fancy-card-link"
                    href={ safeHref( url ) }
                    target={options.isNewTab ? "_blank" : undefined}
                    rel={options.isNewTab ? "noopener noreferrer" : undefined}
                  >
                    {body}
                  </a>
                ) : body}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FancyImageBoxSection;
