import React from "react";
import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  TextareaControl,
  Button,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";
import { InlineMediaUpload } from "../../../../../bpl-tools/Components";

const Items = ({ attributes, setAttributes, index }) => {
  const { items } = attributes || [];

  const middleLists = items[index]?.middleConts?.lists || [];
  const rightFeatures = items[index]?.rightConts?.features || [];

  // ✅ Generalized CRUD Handler
  const handleListChange = (section, key, newData) => {
    const updatedItems = updateData(items, newData, index, section, key);
    setAttributes({ items: updatedItems });
  };

  const handleAdd = (section, key, arr) => {
    const newArr = [...arr, ""];
    handleListChange(section, key, newArr);
  };

  const handleDelete = (section, key, arr, inx) => {
    const newArr = arr.filter((_, i) => i !== inx);
    handleListChange(section, key, newArr);
  };

  const handleCopy = (section, key, arr, inx) => {
    const newArr = [...arr];
    newArr.splice(inx + 1, 0, arr[inx]);
    handleListChange(section, key, newArr);
  };

  // ✅ Reusable List Block Renderer
  const renderListBlock = (label, section, key, arr) => (
    <div style={{ marginTop: "15px" }}>
      <label
        style={{
          fontWeight: "600",
          display: "block",
          marginBottom: "8px",
        }}
      >
        {label}
      </label>

      {arr.map((item, inx) => (
        <div
          key={inx}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "8px",
          }}
        >
          <InputControl
            style={{ flex: 1 }}
            placeholder={__("List item...", "section-collection")}
            value={item}
            onChange={(value) => {
              const newArr = [...arr];
              newArr[inx] = value;
              handleListChange(section, key, newArr);
            }}
          />

          {/* Copy button */}
          <Button
            style={{
              background: "#f0f0f0",
              width: "28px",
              height: "28px",
              padding: "0",
              borderRadius: "4px",
              fontSize: "14px",
              lineHeight: "1",
            }}
            onClick={() => handleCopy(section, key, arr, inx)}
            title={ __( 'Copy', 'section-collection' ) }
          >
            📄
          </Button>

          {/* Delete button */}
          <Button
            isDestructive
            style={{
              background: "#ffdddd",
              width: "28px",
              height: "28px",
              padding: "0",
              borderRadius: "4px",
              fontSize: "14px",
              lineHeight: "1",
            }}
            onClick={() => handleDelete(section, key, arr, inx)}
            title={ __( 'Delete', 'section-collection' ) }
          >
            ❌
          </Button>
        </div>
      ))}

      {/* Add new button */}
      <Button
        style={{
          marginTop: "10px",
          width: "100%",
          padding: "8px 0",
          background: "#146EF5",
          color: "#fff",
          borderRadius: "4px",
          fontWeight: "500",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={() => handleAdd(section, key, arr)}
      >
        {__("Add A New Item", "section-collection")}
      </Button>

    </div>
  );

  return (
    <div
      style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "6px" }}
    >
      {/* Image Upload */}
      <InlineMediaUpload
        className="mt10"
        label={__("Photo", "section-collection")}
        placeholder={__("photo url...", "section-collection")}
        types={["photo"]}
        value={items[index]?.image}
        onChange={(value) =>
          setAttributes({
            items: updateData(items, value, index, "image"),
          })
        }
      />
      {/* ✅ Right Section Title */}
      <InputControl
        className="mt10"
        label={__("Overview Title", "section-collection")}
        placeholder={__("overview title...", "section-collection")}
        value={items[index]?.rightConts?.title}
        onChange={(value) =>
          setAttributes({
            items: updateData(items, value, index, "rightConts", "title"),
          })
        }
      />

      {/* ✅ Features Section */}
      {renderListBlock("Features", "rightConts", "features", rightFeatures)}

      <InputControl
        className="mt10"
        label={__("Button Title", "section-collection")}
        placeholder={__("button title...", "section-collection")}
        value={items[index]?.rightConts?.btn?.title}
        onChange={(value) =>
          setAttributes({
            items: updateData(items, value, index, "rightConts", "btn", "title"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button URL", "section-collection")}
        placeholder={__("button url...", "section-collection")}
        value={items[index]?.rightConts?.btn?.url}
        onChange={(value) =>
          setAttributes({
            items: updateData(items, value, index, "rightConts", "btn", "url"),
          })
        }
      />
    </div>
  );
};

export default Items;
