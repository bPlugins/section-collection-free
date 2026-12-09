import { __ } from "@wordpress/i18n";

import {
  Flex,
  PanelBody,
  __experimentalUnitControl as UnitControl,
  SelectControl,
} from "@wordpress/components";
import { updateData } from "../../../../utils/functions";
// import { BoxControl, Device, ItemsPanel, Label } from '../../../../../bpl-tools/Components';
import {
  BoxControl,
  Device,
  InlineMediaUpload,
  Label,
} from "../../../../../../../bpl-tools/Components";

const General = ({ attributes, setAttributes, device }) => {
  const { layout, textAlign, image} = attributes;
  const { section} = layout || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex className="mb5">
          <Label className="mt0">{__("Section Margin", "section-collection")}</Label>
          <Device />
        </Flex>
        <BoxControl
          values={section.margin[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "section", "margin", device),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Section Padding", "section-collection")}</Label>
          <Device />
        </Flex>
        <BoxControl
          values={section.padding[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "section", "padding", device),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Section Min Height", "section-collection")}</Label>
          <Device />
        </Flex>
        <UnitControl
          value={section.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "section",
                "minHeight",
                device
              ),
            })
          }
        />
        <SelectControl
          className="mt10"
          label={__("Text Align", "section-collection")}
          value={textAlign}
          onChange={(value) => {
            setAttributes({ textAlign: value });
          }}
          options={[
            { value: "left", label: __("Left", "section-collection") },
            { value: "center", label: __("Center", "section-collection") },
            { value: "right", label: __("Right", "section-collection") },
          ]}
        />
        <InlineMediaUpload
          className="mt10"
          label={__("Image", "section-collection")}
          value={image}
          onChange={(value) => {
            setAttributes({ image: value });
          }}
        />
      </PanelBody>
    </>
  );
};

export default General;