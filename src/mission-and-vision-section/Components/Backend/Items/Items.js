import { updateData } from "../../../utils/functions";
import { __ } from "@wordpress/i18n";
import {
  Flex,
  FormToggle,
  __experimentalInputControl as InputControl,
  TextareaControl,
} from "@wordpress/components";
const Items = ({ attributes, setAttributes, index }) => {
  const { cardsData } = attributes || [];
  return (
    <div>
      <InputControl
        className="mt10"
        label={__("Icon", "section-collection")}
        placeholder={__("icon/emoji...", "section-collection")}
        value={cardsData[index]?.icon}
        onChange={(value) =>
          setAttributes({
            cardsData: updateData(cardsData, value, index, "icon"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={cardsData[index]?.title}
        onChange={(value) =>
          setAttributes({
            cardsData: updateData(cardsData, value, index, "title"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={cardsData[index]?.description}
        onChange={(value) =>
          setAttributes({
            cardsData: updateData(cardsData, value, index, "description"),
          })
        }
      />
      <Flex justify="start" align="center" gap={2}>
        <FormToggle
          checked={cardsData[index]?.isClickAble}
          onChange={() =>
            setAttributes({
              cardsData: updateData(
                cardsData,
                !cardsData[index]?.isClickAble,
                index,
                "isClickAble"
              ),
            })
          }
        />
        <p className="mt10">{__("Link the card", "section-collection")}</p>
      </Flex>
      {cardsData[index]?.isClickAble && (
        <InputControl
          label={__("URL", "section-collection")}
          placeholder="https://"
          value={cardsData[index]?.url}
          onChange={(value) =>
            setAttributes({
              cardsData: updateData(cardsData, value, index, "url"),
            })
          }
        />
      )}
    </div>
  );
};

export default Items
