import { useState } from 'react';
import { safeHref, safeIcon } from '../../../utils/security';

// 2.0.15: the back-side button linked to "#" when no link was set — it now shows only with a title and a real
// link; keyboard users can flip a card (focus or Enter/Space) and reach its button; on touch screens a tap flips
// the card (hover never fired there); the icon is hidden from screen readers.

const FlipBox = ({ attributes }) => {
  const { boxes = [], options = {} } = attributes || {};
  const [ flipped, setFlipped ] = useState( {} );
  const toggle = ( i ) => setFlipped( ( f ) => ( { ...f, [ i ]: ! f[ i ] } ) );

  return (
    <div className={`bpl-scfbs ${ options?.flipDir === "vertical" ? "bpsc-fb-vertical" : "" }`}>
      <div className="container">
        <div className="boxes-grid">
          {boxes.map((box, index) => {
            const { icon, title, description, button } = box || {};
            const url = String( button?.link || "" ).trim();
            const showBtn = button?.title && url && url !== "#";
            return (
              <div
                key={index}
                className={`flipbox-container box-${index + 1}${ flipped[ index ] ? " is-flipped" : "" }`}
                tabIndex={showBtn ? -1 : 0}
                role={showBtn ? undefined : "group"}
                aria-label={showBtn ? undefined : title}
                onClick={( e ) => { if ( ! e.target.closest( "a" ) ) toggle( index ); }}
                onKeyDown={( e ) => {
                  if ( ( e.key === "Enter" || e.key === " " ) && ! e.target.closest( "a" ) ) {
                    e.preventDefault();
                    toggle( index );
                  }
                }}
              >
                <div className="flipbox-wrapper">
                  <div className="flipbox-front">
                    <span className="flipbox-overlay"></span>
                    <div className="flipbox-content">
                      <div className="icon-box">
                        {icon && (
                          <div className="icon-container" aria-hidden="true">
                            <span className="icon">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                dangerouslySetInnerHTML={{ __html: safeIcon( icon ) }}
                              />
                            </span>
                          </div>
                        )}
                        <div className="content">
                          <h3 className="title">{title}</h3>
                          {description && (
                            <p className="description">
                              <span>{description}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flipbox-back">
                    <span className="flipbox-overlay"></span>
                    <div className="flipbox-content">
                      {box?.backText && <p className="bpsc-fb-backtext">{box.backText}</p>}
                      {showBtn && (
                        <a
                          href={ safeHref( url ) }
                          target={options.isNewTab ? "_blank" : undefined}
                          rel={options.isNewTab ? "noopener noreferrer" : undefined}
                          className="flipbox-button"
                        >
                          <span>
                            <span className="button-text">{button.title}</span>
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FlipBox;
