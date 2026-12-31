import { InlineMediaUpload, Label } from "../../../../../../bpl-tools/Components";
import { __ } from "@wordpress/i18n";
import { updateData } from "../../../utils/functions";
import {
  Flex,
  FlexBlock,
  FlexItem,
  __experimentalInputControl as InputControl,
  __experimentalNumberControl as NumberControl,
  TextareaControl,
  SelectControl,
} from "@wordpress/components";

const Items = ({ attributes, setAttributes, index }) => {
  const {cards} = attributes || []
  return (
    <div>
      <InlineMediaUpload
        label={__("Before Image", "section-collection")}
        placeholder={__("before image...", "section-collection")}
        value={cards[index]?.beforeSrc}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "beforeSrc"),
          })
        }
      />
      <SelectControl
        className="mt10"
        label={__("Before effect", "section-collection")}
        help={__("Leave the before image empty to make it from the after image with this effect.", "section-collection")}
        value={cards[index]?.beforeEffect || ""}
        options={[
          { label: __("None", "section-collection"), value: "" },
          { label: __("Black & white", "section-collection"), value: "grayscale" },
          { label: __("Sepia (old photo)", "section-collection"), value: "sepia" },
          { label: __("Faded colours", "section-collection"), value: "faded" },
          { label: __("Blur", "section-collection"), value: "blur" },
          { label: __("Darker", "section-collection"), value: "dark" },
        ]}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "beforeEffect"),
          })
        }
        __nextHasNoMarginBottom
      />
      <InlineMediaUpload
        className="mt10"
        label={__("After Image", "section-collection")}
        placeholder={__("after image...", "section-collection")}
        value={cards[index]?.afterSrc}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "afterSrc"),
          })
        }
      />
      <Flex className="mt10">
        <FlexItem>
          <Label className="mt0">{ __( 'Left Label', 'section-collection' ) }</Label>
        </FlexItem>
        <FlexBlock>
          <InputControl
            placeholder={__("left label...", "section-collection")}
            value={cards[index]?.leftLabel}
            onChange={(value) =>
              setAttributes({
                cards: updateData(cards, value, index, "leftLabel"),
              })
            }
          />
        </FlexBlock>
      </Flex>

      <Flex className="mt10">
        <FlexItem>
          <Label className="mt0">{ __( 'Right Label', 'section-collection' ) }</Label>
        </FlexItem>
        <FlexBlock>
          <InputControl
            placeholder={__("right label...", "section-collection")}
            value={cards[index]?.rightLabel}
            onChange={(value) =>
              setAttributes({
                cards: updateData(cards, value, index, "rightLabel"),
              })
            }
          />
        </FlexBlock>
      </Flex>
      <NumberControl
        className="mt10"
        help={__("save and reload for initial position", "section-collection")}
        label={__("Initial Position", "section-collection")}
        value={cards[index]?.initialValue}
        max={100}
        min={10}
        step={1}
        shiftStep={10}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "initialValue"),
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
        label={__("Sub Title", "section-collection")}
        placeholder={__("sub title...", "section-collection")}
        value={cards[index]?.text}
        onChange={(value) =>
          setAttributes({
            cards: updateData(cards, value, index, "text"),
          })
        }
      />
    </div>
  );
};

export default Items
