import i18n from '../../../utils/editorText';
import { useState } from "react";
import FaqItem from "../../utils/FaqItem";
import RichText, { clean } from "../../../utils/RichTextLite";
import { updateData } from "../../utils/functions";
import { safeHref, safeIcon } from '../../../utils/security';

// 2.0.15: a button without a link (empty or "#") was a link to "#" — it is now a plain label.
const FaqLink = ( { faqs, options, children, ...rest } ) => {
  const url = String( faqs?.buttonLink || "" ).trim();
  return url && url !== "#"
    ? <a href={ safeHref( url ) } target={ options?.isLinkTarget ? "_blank" : undefined } rel={ options?.isLinkTarget ? "noopener noreferrer" : undefined } { ...rest }>{ children }</a>
    : <span { ...rest }>{ children }</span>;
};

const Style3 = ({ faqs, setAttributes, attributes, isView }) => {
  const { faqItems } = attributes;

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="container">
      <div className="faq-wrapper">
        <div className="faq-left">
          {attributes?.options?.isShowButton &&
            (isView ? (
              <FaqLink
                faqs={faqs}
                options={attributes?.options}
                className="contact-btn"
              >
                <span
                  className="buttonIcon"
                  dangerouslySetInnerHTML={{ __html: safeIcon( faqs?.buttonIcon )}}
                ></span>
                <span dangerouslySetInnerHTML={{ __html: clean( faqs?.buttonText ) }} />
              </FaqLink>
            ) : (
              <span className="contact-btn">
                <span
                  className="buttonIcon"
                  dangerouslySetInnerHTML={{ __html: safeIcon( faqs?.buttonIcon )}}
                ></span>
                <RichText
                  value={faqs?.buttonText}
                  onChange={(value) =>
                    setAttributes({
                      faqs: updateData(faqs, value, "buttonText"),
                    })
                  }
                />
              </span>
            ))}
          {isView ? (
            <h2 className="title style-3-title" dangerouslySetInnerHTML={{ __html: clean( faqs?.title ) }} />
          ) : (
            <RichText
              placeholder={ i18n.__( ' title Here...', 'section-collection' ) }
              value={faqs?.title}
              className="title style-3-title"
              onChange={(value) => {
                setAttributes({ faqs: updateData(faqs, value, "title") });
              }}
            />
          )}

          {isView ? (
            <p className="description" dangerouslySetInnerHTML={{ __html: clean( faqs?.description ) }} />
          ) : (
            <RichText
              placeholder={ i18n.__( 'Enter Your Description Here...', 'section-collection' ) }
              value={faqs?.description}
              className="description"
              onChange={(value) => {
                setAttributes({ faqs: updateData(faqs, value, "description") });
              }}
            />
          )}
        </div>

        <div className="faq-right">
          {faqItems.map((item, index) => (
            <FaqItem
              isView={isView}
              key={index}
              index={index}
              question={item.question}
              answer={item.answer}
              isActive={activeIndex === index}
              onClick={() => toggleFaq(index)}
              attributes={attributes}
              setAttributes={setAttributes}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Style3;
