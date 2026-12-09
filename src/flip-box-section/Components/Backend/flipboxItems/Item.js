import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  TextareaControl,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";
import {
  IconLibrary,
  InlineMediaUpload,
} from "../../../../../../bpl-tools/Components";

const Items = ({ attributes, setAttributes, index }) => {
  const { boxes } = attributes || [];

  return (
    <div>
      <IconLibrary
        label={__("Select Icon", "section-collection")}
        value={boxes[index]?.icon}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "icon"),
          })
        }
      />
      <InlineMediaUpload
        label={__("Front Image", "section-collection")}
        placeholder={__("front image...", "section-collection")}
        value={boxes[index]?.images?.front}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "images", "front"),
          })
        }
      />
      <InlineMediaUpload
        label={__("Back Image", "section-collection")}
        placeholder={__("back image...", "section-collection")}
        value={boxes[index]?.images?.back}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "images", "back"),
          })
        }
      />
      {/* Category Name */}
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={boxes[index]?.title}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "title"),
          })
        }
      />

      {/* Title */}
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={boxes[index]?.description}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "description"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Back side text", "section-collection")}
        help={__("Shown on the back of the card, above the button.", "section-collection")}
        value={boxes[index]?.backText || ""}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "backText"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button Title", "section-collection")}
        placeholder={__("button title...", "section-collection")}
        value={boxes[index]?.button?.title}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "button", "title"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button Link", "section-collection")}
        placeholder="https://"
        help={__("The button shows when it has a title and a link.", "section-collection")}
        value={boxes[index]?.button?.link}
        onChange={(value) =>
          setAttributes({
            boxes: updateData(boxes, value, index, "button", "link"),
          })
        }
      />
    </div>
  );
};

export default Items;
