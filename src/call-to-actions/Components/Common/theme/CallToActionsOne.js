import i18n from '../../../../utils/editorText';
import RichText, { inEditor, clean } from "../../../../utils/RichTextLite";

// 2.0.15: a button without a link was a link to "#" — it is now a plain label; text is cleaned before it is shown.
const CtaLink = ( { cta, children, ...rest } ) => {
  const url = String( cta?.buttonLink || "" ).trim();
  return url && url !== "#"
    ? <a href={ safeHref( url ) } target={ cta?.buttonNewTab ? "_blank" : undefined } rel={ cta?.buttonNewTab ? "noopener noreferrer" : undefined } { ...rest }>{ children }</a>
    : <span { ...rest }>{ children }</span>;
};
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { safeHref, safeIcon } from '../../../../utils/security';

const CallToActionsOne = ({ attributes, setAttributes, }) => {

  const isEditor = inEditor();
  const { callToActions,showIcon } = attributes;

  return (
    <div className="cta-main-container">
      <div className="cta-sub-container">
        <div className="cta-container-row ">
          <div className="cta-col">
            <div className="cta-section ">
              <div className="cta-row-section ">
                {callToActions?.map((cta, index) => (
                  <>
                    <div className="cta-hero-section " key={index}>
                      {isEditor ? (
                        <>
                          {/* heading */}
                          <h2 className="cta-title">
                            <RichText className="textCta"
                              tagName="span"
                              value={cta?.title}
                              onChange={(v) =>setAttributes({callToActions: updateData(callToActions, v, index, "title"),})}
                              allowedFormats={["core/bold","core/italic","core/link", "core/text-color",]}
                             // placeholder="Enter Your Heading"
                            />
                            <span className="cta-highlight-text">
                              <RichText
                                className="cta-highlight-text"
                                tagName="span"
                                value={cta?.highlight}
                                onChange={(v) =>setAttributes({callToActions: updateData(callToActions, v, index, "highlight"),})}
                                allowedFormats={["core/bold","core/italic","core/link","core/text-color",]}
                                placeholder={ i18n.__( 'Enter Your Highlight Text', 'section-collection' ) }
                              />
                            </span>
                          </h2>

                          {/* dec */}
                          <RichText
                            className="cta-sub-title"
                            tagName="p"
                            value={cta.description}
                            onChange={(v) => setAttributes({ callToActions: updateData(callToActions, v, index, "description") })}
                            allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                            placeholder={ i18n.__( 'Enter Your description', 'section-collection' ) }
                          />

                          {/* button */}
                          <CtaLink cta={cta} className="cta-button" onClick={(e) => e.preventDefault()}
                          >
                            <RichText
                              className="cta-button-text"
                              tagName="span"
                              value={cta?.buttonName}
                              onChange={(v) =>setAttributes({callToActions: updateData(callToActions, v, index, "buttonName"),})}
                              placeholder={ i18n.__( 'Enter Button Text', 'section-collection' ) }
                            />
                             {showIcon && (
                              <div className="cta-button-icon" dangerouslySetInnerHTML={{ __html: safeIcon( cta?.icon )}} />
                              )}
                            
                          </CtaLink>
                        </>

                      ) : (
                      // FrontEnd 
                        <>
                        {/* Heading */}
                          <h2 className="cta-title">
                            <span className="textCta" dangerouslySetInnerHTML={{ __html: clean( cta?.title ) }} />{" "}
                            <span className="cta-highlight-text" dangerouslySetInnerHTML={{ __html: clean( cta?.highlight ) }}/>
                          </h2>
                          <p className="cta-sub-title" dangerouslySetInnerHTML={{ __html: clean( cta.description ) }} />

                          {/* button Front */}
                          <CtaLink cta={cta} className="cta-button"
                          >
                            <span className="cta-button-text">{cta?.buttonName}</span>

                            {showIcon && (
                              <div className="cta-button-icon" dangerouslySetInnerHTML={{ __html: safeIcon( cta?.icon )}}/>
                            )}
                            
                          </CtaLink>
                        </>
                      )}
                    </div>
                  </>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallToActionsOne;
