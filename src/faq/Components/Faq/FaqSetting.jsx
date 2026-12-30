import i18n from '../../../utils/editorText';
import { TextControl } from "@wordpress/components";
import { updateData } from "../../utils/functions";
const FaqSetting = (props) => {
  const { attributes, setAttributes, index } = props;
  const { faqItems } = attributes;
  const item = faqItems[index];

  return (
    <div>
      <TextControl
        label={ i18n.__( 'Question', 'section-collection' ) }
        value={item.question}
        onChange={(value) =>
          setAttributes({
            faqItems: updateData(faqItems, value, index, "question"),
          })
        }
      />
      <TextControl
        label={ i18n.__( 'Answer', 'section-collection' ) }
        value={item.answer}
        onChange={(value) =>
          setAttributes({
            faqItems: updateData(faqItems, value, index, "answer"),
          })
        }
      />
    </div>
  );
};

export default FaqSetting;
