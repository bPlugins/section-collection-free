import i18n from '../../utils/editorText';
import { useRef } from "react";
import RichText from "../../utils/RichTextLite";
import { updateData } from "./functions";
import { safeIcon } from '../../utils/security';

const FaqItem = ({
  question,
  answer,
  isActive,
  onClick,
  attributes,
  setAttributes,
  isView,
  index,
  faqCategory,
}) => {
  const { options, faqItems, faqs } = attributes;
  // 2.0.15: open answers were cut off at 400px — the open height now fits the answer
  const answerRef = useRef( null );
  const openHeight = answerRef.current ? answerRef.current.scrollHeight + 40 : 1000;


  return (
    <div className={`faq-item`}>
      <div
        className={`faq-question ${isActive ? "active" : ""}`}
        onClick={onClick}
      >
        {isView ? (
          <RichText.Content value={question} tagName="h3" className="question"></RichText.Content>
        ) : (
          <RichText
            placeholder={ i18n.__( 'Enter Your Questions Here...', 'section-collection' ) }
            className="question"
            value={question}
            tagName="h3"
            onChange={(value) => {
              if (options?.selectedTheme === "theme1") {
                setAttributes({
                  faqs: {
                    ...faqs,
                    faqItems: {
                      ...faqs?.faqItems,
                      [faqCategory]: updateData(
                        faqs?.faqItems?.[faqCategory],
                        value,
                        index,
                        "question"
                      ),
                    },
                  },
                });
              } else {
                setAttributes({
                  faqItems: updateData(faqItems, value, index, "question"),
                });
              }
            }}
          />
        )}
        <button type="button" className="toggle-btn" aria-expanded={ isActive ? "true" : "false" } aria-label={ isActive ? i18n.__( 'Hide answer', 'section-collection' ) : i18n.__( 'Show answer', 'section-collection' ) }>
          <span
            className="icon"
            dangerouslySetInnerHTML={{ __html: safeIcon( options?.icon )}}
          ></span>
        </button>
      </div>
      <div
        ref={ answerRef }
        className={`faq-answer`}
        aria-hidden={ isActive ? undefined : "true" }
        style={{
          maxHeight: isActive ? `${ openHeight }px` : "0",
          padding: isActive ? "10px 10px" : "0px 10px",
        }}
      >
        
        {isView ? (
          <RichText.Content value={answer}  tagName="p" className="faq-answer-dec"></RichText.Content>
        ) : (
          <RichText
            placeholder={ i18n.__( 'Enter Your Answer Here...', 'section-collection' ) }
            className="faq-answer-dec"
            value={answer}
            tagName="p"
            onChange={(value) => {
              if (options?.selectedTheme === "theme1") {
                setAttributes({
                  faqs: {
                    ...faqs,
                    faqItems: {
                      ...faqs?.faqItems,
                      [faqCategory]: updateData(
                        faqs?.faqItems?.[faqCategory],
                        value,
                        index,
                        "answer"
                      ),
                    },
                  },
                });
              } else {
                setAttributes({
                  faqItems: updateData(faqItems, value, index, "answer"),
                });
              }
            }}
          />
        )}
      </div>
    </div>
  );
};
export default FaqItem;
