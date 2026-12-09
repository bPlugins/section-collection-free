import { __ } from "@wordpress/i18n";
import { InlineMediaUpload } from "../../../../../bpl-tools/Components";
import {
  __experimentalInputControl as InputControl,
  TextareaControl,
  __experimentalNumberControl as NumberControl,
} from "@wordpress/components";
import { updateData } from "../../utils/functions";
const Items = ({ attributes, setAttributes, index }) => {
  const { data } = attributes || [];
  return (
    <div>
      <InlineMediaUpload
        label={__("Photo", "section-collection")}
        placeholder={__("photo url...", "section-collection")}
        types={["photo"]}
        value={data[index]?.image}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "image"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Category", "section-collection")}
        placeholder={__("category...", "section-collection")}
        value={data[index]?.category}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "category"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={data[index]?.title}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "title"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={data[index]?.description}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "description"),
          })
        }
      />
      <NumberControl
        className="mt10"
        label={__("Rating", "section-collection")}
        placeholder={__("rating...", "section-collection")}
        value={data[index]?.rating}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "rating"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button Text", "section-collection")}
        placeholder={__("button text...", "section-collection")}
        value={data[index]?.btn?.text}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "btn", "text"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button link", "section-collection")}
        placeholder={__("button link...", "section-collection")}
        value={data[index]?.btn?.link}
        onChange={(value) =>
          setAttributes({
            data: updateData(data, value, index, "btn", "link"),
          })
        }
      />
    </div>
  );
};

export default Items;
