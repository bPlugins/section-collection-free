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

const Style1 = ({ faqs, setAttributes, attributes, isView }) => {
  const [leftActiveIndex, setLeftActiveIndex] = useState(null);
  const [rightActiveIndex, setRightActiveIndex] = useState(null);

  const toggleLeftFaq = (index) => {
    setLeftActiveIndex(leftActiveIndex === index ? null : index);
  };

  const toggleRightFaq = (index) => {
    setRightActiveIndex(rightActiveIndex === index ? null : index);
  };

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="defaultThemeContainer">
      <div className="heading">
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
                  setAttributes({ faqs: updateData(faqs, value, "buttonText") })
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
      </div>

      <div className="container">
        <div className="faq-wrapper">
          <div className="faq-left">
            <div className="custom-shadow">
              {isView ? (
                <h5 className="card-title" dangerouslySetInnerHTML={{ __html: clean( faqs?.faqItems?.titleOne ) }} />
              ) : (
                <RichText
                  className="card-title"
                  value={faqs?.faqItems?.titleOne}
                  onChange={(value) => {
                    setAttributes({
                      faqs: updateData(faqs, value, "faqItems", "titleOne"),
                    });
                  }}
                ></RichText>
              )}
              {faqs?.faqItems?.general.map((item, index) => (
                <FaqItem
                  key={index}
                  isView={isView}
                  index={index}
                  question={item.question}
                  answer={item.answer}
                  isActive={leftActiveIndex === index}
                  onClick={() => toggleLeftFaq(index)}
                  attributes={attributes}
                  setAttributes={setAttributes}
                  faqCategory="general"
                />
              ))}
            </div>
          </div>

          <div className="faq-right">
            <div className="custom-shadow">
              {isView ? (
                <h5 className="card-title" dangerouslySetInnerHTML={{ __html: clean( faqs?.faqItems?.titleTwo ) }} />
              ) : (
                <RichText
                  className="card-title"
                  value={faqs?.faqItems?.titleTwo}
                  onChange={(value) => {
                    setAttributes({
                      faqs: updateData(faqs, value, "faqItems", "titleTwo"),
                    });
                  }}
                ></RichText>
              )}
              {faqs?.faqItems?.generalTwo.map((item, index) => (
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
                  faqCategory="generalTwo"
                />
              ))}
            </div>
            <div className="custom-shadow support-section">
              {isView ? (
                <h5 className="card-title" dangerouslySetInnerHTML={{ __html: clean( faqs?.faqItems?.titleThree ) }} />
              ) : (
                <RichText
                  className="card-title"
                  value={faqs?.faqItems?.titleThree}
                  onChange={(value) => {
                    setAttributes({
                      faqs: updateData(faqs, value, "faqItems", "titleThree"),
                    });
                  }}
                ></RichText>
              )}
              {faqs?.faqItems?.support.map((item, index) => (
                <FaqItem
                  isView={isView}
                  key={index}
                  index={index}
                  question={item.question}
                  answer={item.answer}
                  isActive={rightActiveIndex === index}
                  onClick={() => toggleRightFaq(index)}
                  attributes={attributes}
                  setAttributes={setAttributes}
                  faqCategory="support"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Style1;
