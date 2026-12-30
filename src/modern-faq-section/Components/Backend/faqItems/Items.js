import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  Flex,
  FlexBlock,
  TextareaControl,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";
import { Label } from "../../../../../../bpl-tools/Components";

const Items = ({ attributes, setAttributes, index }) => {
  const { faqData } = attributes || [];

  // Add new question
  const addNewQuestion = () => {
    const newFaqData = structuredClone(faqData); // Deep clone
    newFaqData[index].items.push({
      question: "Demo Question",
      answer: "Demo Answer",
    });
    setAttributes({ faqData: newFaqData });
  };

  // Delete question
  const deleteQuestion = (idx) => {
    const newFaqData = structuredClone(faqData);
    newFaqData[index].items.splice(idx, 1);
    setAttributes({ faqData: newFaqData });
  };

  // Copy question
  const copyQuestion = (idx) => {
    const newFaqData = structuredClone(faqData);
    const itemToCopy = { ...newFaqData[index].items[idx] };
    newFaqData[index].items.splice(idx + 1, 0, itemToCopy);
    setAttributes({ faqData: newFaqData });
  };

  return (
    <div
      style={{
        padding: "15px",
        border: "1px solid #e1e1e1",
        borderRadius: "8px",
        marginBottom: "20px",
      }}
    >
      {/* Category Name */}
      <InputControl
        className="mt10"
        label={__("Category Name", "section-collection")}
        placeholder={__("category name...", "section-collection")}
        value={faqData[index]?.category}
        onChange={(value) =>
          setAttributes({
            faqData: updateData(faqData, value, index, "category"),
          })
        }
        style={{ marginBottom: "15px" }}
      />

      {/* Title */}
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={faqData[index]?.title}
        onChange={(value) =>
          setAttributes({
            faqData: updateData(faqData, value, index, "title"),
          })
        }
        style={{ marginBottom: "20px" }}
      />

      {/* Questions */}
      {faqData[index].items.map((item, idx) => (
        <div
          key={idx}
          style={{ padding: "15px 0", borderBottom: "1px solid #eee" }}
        >
          {/* Question */}
          <Flex align="center" style={{ marginBottom: "10px" }}>
            <Label style={{ fontWeight: 600, marginRight: "10px" }}>{`Q${
              idx + 1
            }:`}</Label>
            <FlexBlock>
              <InputControl
                placeholder={__("Question...", "section-collection")}
                value={item?.question}
                onChange={(value) =>
                  setAttributes({
                    faqData: updateData(
                      faqData,
                      value,
                      index,
                      "items",
                      idx,
                      "question"
                    ),
                  })
                }
              />
            </FlexBlock>
          </Flex>

          {/* Answer */}
          <Flex align="center" style={{ marginBottom: "10px" }}>
            <Label style={{ fontWeight: 600, marginRight: "10px" }}>{`A${
              idx + 1
            }:`}</Label>
            <FlexBlock>
              <TextareaControl
                placeholder={__("Answer...", "section-collection")}
                value={item?.answer}
                onChange={(value) =>
                  setAttributes({
                    faqData: updateData(
                      faqData,
                      value,
                      index,
                      "items",
                      idx,
                      "answer"
                    ),
                  })
                }
              />
            </FlexBlock>
          </Flex>

          {/* Action Buttons */}
          <Flex justify="flex-end" style={{ gap: "10px", marginTop: "5px" }}>
            <button
              className="bpl-sc-mfaq-question-delete-btn"
              onClick={() => deleteQuestion(idx)}
            >
              { __( 'Delete', 'section-collection' ) }
            </button>
            <button
              className="bpl-sc-mfaq-question-copy-btn"
              onClick={() => copyQuestion(idx)}
            >
              { __( 'Duplicate', 'section-collection' ) }
            </button>
          </Flex>
        </div>
      ))}

      {/* Add new question */}
      <div style={{ marginTop: "15px" }}>
        <button
          className="bpl-sc-mfaq-question-add-btn"
          onClick={addNewQuestion}
        >
          { __( 'Add New Question +', 'section-collection' ) }
        </button>
      </div>
    </div>
  );
};

export default Items;
