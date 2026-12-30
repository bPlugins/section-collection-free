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

const Style2 = ({ faqs, setAttributes, attributes, isView }) => {
  const words = String( faqs?.title || "" ).replace( /<[^>]*>/g, "" ).split(" ");
  const { faqItems } = attributes;
  const lastWord = words.pop();
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <div className="container">
      <div className="faq-wrapper">
        <div className="faq-left">
          <h2 className="title">
            {words.join(" ")} <span className="highlight">{lastWord}</span>
          </h2>

          {isView ? (
            <p className="description" dangerouslySetInnerHTML={{ __html: clean( faqs?.description ) }} />
          ) : (
            <RichText
              placeholder={ i18n.__( 'Enter Your Description Here......', 'section-collection' ) }
              value={faqs?.description}
              className="description"
              onChange={(value) => {
                setAttributes({ faqs: updateData(faqs, value, "description") });
              }}
            />
          )}
          {attributes?.options?.isShowButton &&
            (isView ? (
              <FaqLink
                faqs={faqs}
                options={attributes?.options}
                className="contact-btn"
              >
                <span className="contact-btn-text" dangerouslySetInnerHTML={{ __html: clean( faqs?.buttonText ) }} />
                <span
                  className="buttonIcon"
                  dangerouslySetInnerHTML={{ __html: safeIcon( faqs?.buttonIcon )}}
                ></span>
              </FaqLink>
            ) : (
              <span className="contact-btn">
                <RichText
                  className="contact-btn-text"
                  value={faqs?.buttonText}
                  onChange={(value) =>
                    setAttributes({
                      faqs: updateData(faqs, value, "buttonText"),
                    })
                  }
                />
                <span
                  className="buttonIcon"
                  dangerouslySetInnerHTML={{ __html: safeIcon( faqs?.buttonIcon )}}
                ></span>
              </span>
            ))}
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

export default Style2;
