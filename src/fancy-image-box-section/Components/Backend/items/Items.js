import {  InlineMediaUpload } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../utils/functions";
import { __ } from "@wordpress/i18n";

import {
  __experimentalInputControl as InputControl,
} from "@wordpress/components";
const Items = ({ attributes, setAttributes, index }) => {
  const { cards, options } = attributes || [];

  return (
    <div>
      <InlineMediaUpload
        label={__("Image", "section-collection")}
        value={cards[index]?.image}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "image"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Tag", "section-collection")}
        placeholder={__("tag...", "section-collection")}
        value={cards[index]?.tag}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "tag"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={cards[index]?.title}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "title"),
          })
        }
      />
      {options?.isCardsClick && (
        <InputControl
          className="mt10"
          label={__("Link (used when Clickable Card is on)", "section-collection")}
          placeholder={__("url...", "section-collection")}
          value={cards[index]?.url}
          onChange={(value) =>
            setAttributes({
              cards: updateData(cards, value, index, "url"),
            })
          }
        />
      )}
    </div>
  );
};

export default Items;
