import { safeHref, safeIcon } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

// 2.0.15: the button was always printed and linked to "#" when no link was set — it now shows only with a title and
// a real link; the icon is hidden from screen readers (the title says it).

const ServiceCard = ({ attributes }) => {
  const { cards = [], options = {} } = attributes || {};

  return (
    <section className="card__container">
      {cards.map((card, index) => {
        const url = String( card?.button?.url || "" ).trim();
        const showBtn = card?.button?.title && url && url !== "#";
        return (
          <div className="card__bx" key={index} style={{ "--clr": cssColor( card.themeColor ) }}>
            <div className="shadow__div">
              <div className="card__data">
                {card?.icon && (
                  <div className="card__icon" aria-hidden="true">
                    <div dangerouslySetInnerHTML={{ __html: safeIcon( card.icon ) }} />
                  </div>
                )}
                <div className="card__content">
                  <h3>{card.title}</h3>
                  {card?.description && <p>{card.description}</p>}
                  {showBtn && (
                    <a
                      href={ safeHref( url ) }
                      target={options.isNewTab ? "_blank" : undefined}
                      rel={options.isNewTab ? "noopener noreferrer" : undefined}
                      className="flipbox-button"
                    >
                      {card.button.title}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default ServiceCard;
