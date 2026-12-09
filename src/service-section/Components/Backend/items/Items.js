import { ColorControl, IconLibrary } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../utils/functions";
import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  TextareaControl,
} from "@wordpress/components";
const Items = ({ attributes, setAttributes, index }) => {
  const { cards } = attributes || [];
  return (
    <div>
      <IconLibrary
        label={__("Select Icon", "section-collection")}
        value={cards[index]?.icon}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "icon"),
          })
        }
      />
      <ColorControl
        label={__("Theme Color", "section-collection")}
        value={cards[index]?.themeColor}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "themeColor"),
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
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={cards[index]?.description}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "description"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button Title", "section-collection")}
        placeholder={__("button title...", "section-collection")}
        value={cards[index]?.button?.title}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "button", "title"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Button link (the button shows when it has a title and a link)", "section-collection")}
        placeholder={__("button url...", "section-collection")}
        value={cards[index]?.button?.url}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "button", "url"),
          })
        }
      />
    </div>
  );
};

export default Items
