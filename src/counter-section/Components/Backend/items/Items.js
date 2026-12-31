import { IconLibrary, Label } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../utils/functions";
import { __ } from "@wordpress/i18n";

import {
  Flex,
  FlexBlock,
  FlexItem,
  __experimentalInputControl as InputControl,
  __experimentalNumberControl as NumberControl,
  // PanelBody,
  // __experimentalUnitControl as UnitControl,
  // BoxControl as Bcontrol,
  // FormToggle,
} from "@wordpress/components";
const Items = ({ attributes, setAttributes, index }) => {
  const { counterData } = attributes || [];

  return (
    <div>
      <IconLibrary
        label={__("Select Icon", "section-collection")}
        value={counterData[index]?.icon}
        onChange={(value) =>
          setAttributes({
            counterData: updateData(counterData, value, index, "icon"),
          })
        }
      />
      <Flex className="mt10">
        <FlexBlock>
          <Label className="mt0">{ __( 'Label', 'section-collection' ) }</Label>
        </FlexBlock>
        <FlexItem>
          <InputControl
            placeholder={__("label...", "section-collection")}
            value={counterData[index]?.label}
            onChange={(value) =>
              setAttributes({
                counterData: updateData(counterData, value, index, "label"),
              })
            }
          />
        </FlexItem>
      </Flex>
      <Flex className="mt10">
        <FlexBlock>
          <Label className="mt0">{ __( 'Prefix', 'section-collection' ) }</Label>
        </FlexBlock>
        <FlexItem>
          <InputControl
            placeholder={__("prefix...", "section-collection")}
            value={counterData[index]?.prefix}
            onChange={(value) =>
              setAttributes({
                counterData: updateData(counterData, value, index, "prefix"),
              })
            }
          />
        </FlexItem>
      </Flex>
      <Flex className="mt10">
        <FlexBlock>
          <Label className="mt0">{__("Count", "section-collection")}</Label>
        </FlexBlock>
        <FlexItem>
          <NumberControl
            placeholder="500"
            step="any"
            min={0}
            value={counterData[index]?.count}
            onChange={(value) =>
              setAttributes({
                counterData: updateData(counterData, value, index, "count"),
              })
            }
          />
        </FlexItem>
      </Flex>

      <Flex className="mt10">
        <FlexBlock>
          <Label className="mt0">{ __( 'Suffix', 'section-collection' ) }</Label>
        </FlexBlock>
        <FlexItem>
          <InputControl
            placeholder={__("suffix...", "section-collection")}
            value={counterData[index]?.suffix}
            onChange={(value) =>
              setAttributes({
                counterData: updateData(counterData, value, index, "suffix"),
              })
            }
          />
        </FlexItem>
      </Flex>
    </div>
  );
};

export default Items
