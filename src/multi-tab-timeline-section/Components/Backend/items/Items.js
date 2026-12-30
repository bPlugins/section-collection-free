import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  Flex,
  TextareaControl,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";

const Items = ({ attributes, setAttributes, index }) => {
  const { data } = attributes || [];

  const addNewCard = () => {
    const newdata = structuredClone(data); // Deep clone
    newdata[index].cards.push({
      year: "2019",
      title: "Company Founded",
      description:
        "We started our journey with a small but passionate team, driven by a vision to create innovative solutions.",
      icon: "building",
    });
    setAttributes({ data: newdata });
  };

  // Delete question
  const deleteQuestion = (idx) => {
    const newdata = structuredClone(data);
    newdata[index].cards.splice(idx, 1);
    setAttributes({ data: newdata });
  };

  // Copy question
  const copyQuestion = (idx) => {
    const newdata = structuredClone(data);
    const itemToCopy = { ...newdata[index].cards[idx] };
    newdata[index].cards.splice(idx + 1, 0, itemToCopy);
    setAttributes({ data: newdata });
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
      <InputControl
        className="mt10"
        label={__("Tab Name", "section-collection")}
        placeholder={__("tab name...", "section-collection")}
        value={data[index]?.tabName}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "tabName"),
          })
        }
        style={{ marginBottom: "15px" }}
      />
      {data[index].cards.map((item, idx) => (
        <div
          key={idx}
          style={{ padding: "15px 0", borderBottom: "1px solid #eee" }}
        >
          <p>{ __( 'Card', 'section-collection' ) } {idx + 1} :</p>
          <InputControl
            label={__("Date", "section-collection")}
            placeholder={__("Date...", "section-collection")}
            value={item?.year}
            onChange={(value) =>
              setAttributes({
                data: updateData(data, value, index, "cards", idx, "year"),
              })
            }
          />

          <InputControl
            className="mt10"
            label={__("Title", "section-collection")}
            placeholder={__("title...", "section-collection")}
            value={item?.title}
            onChange={(value) =>
              setAttributes({
                data: updateData(data, value, index, "cards", idx, "title"),
              })
            }
          />

          <TextareaControl
            className="mt10"
            label={__("Description", "section-collection")}
            placeholder={__("description...", "section-collection")}
            value={item?.description}
            onChange={(value) =>
              setAttributes({
                data: updateData(
                  data,
                  value,
                  index,
                  "cards",
                  idx,
                  "description",
                ),
              })
            }
          />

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
      <button className="bpl-sc-mfaq-question-add-btn" onClick={addNewCard}>
        { __( 'Add New Item +', 'section-collection' ) }
      </button>
    </div>
  );
};

export default Items;
