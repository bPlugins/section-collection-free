import { __ } from "@wordpress/i18n";
import {
  Flex,
  PanelBody,
  SelectControl,
  ToggleControl,
  __experimentalUnitControl as UnitControl,
  __experimentalInputControl as InputControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import {
  BoxControl,
  Device,
  Label,
  BButtonGroup,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";
import { initialPositionOptions } from "../../../../utils/options";
const General = ({ attributes, setAttributes, device }) => {
  const { layout, data, initialPosition, autoHideOnScroll, displayMode = "floating" } = attributes;
  const {dealTitle, description, discountText, buttonText, buttonLink } = data 

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <BButtonGroup
          label={__("Display", "section-collection")}
          options={[
            { label: __("Floating", "section-collection"), value: "floating" },
            { label: __("Inline in page", "section-collection"), value: "inline" },
          ]}
          value={displayMode}
          onChange={(value) => setAttributes({ displayMode: value })}
        />
        {displayMode !== "inline" && (
          <>
            <SelectControl
              className="mt10"
              label={__("Initial Position", "section-collection")}
              value={initialPosition}
              options={initialPositionOptions}
              onChange={(value) => setAttributes({ initialPosition: value })}
            />
            <ToggleControl
              className="mt10"
              label={__("Auto Hide On Scroll", "section-collection")}
              checked={autoHideOnScroll}
              onChange={(value) => setAttributes({ autoHideOnScroll: value })}
            />
          </>
        )}
        <InputControl
          className="mt10"
          label={__("Title", "section-collection")}
          placeholder={__("title...", "section-collection")}
          value={dealTitle}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "dealTitle"),
            })
          }
        />
        <InputControl
          className="mt5"
          label={__("Description", "section-collection")}
          placeholder={__("description...", "section-collection")}
          value={description}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "description"),
            })
          }
        />
        <InputControl
          className="mt5"
          label={__("Discount Text", "section-collection")}
          placeholder={__("discount text...", "section-collection")}
          value={discountText}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "discountText"),
            })
          }
        />
        <InputControl
          className="mt5"
          label={__("Button Text", "section-collection")}
          placeholder={__("button text...", "section-collection")}
          value={buttonText}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "buttonText"),
            })
          }
        />
        <InputControl
          className="mt5"
          label={__("Button Link", "section-collection")}
          placeholder={__("button link...", "section-collection")}
          value={buttonLink}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "buttonLink"),
            })
          }
        />
        <Flex className="mt10 mb5">
          <Label className="mt0">{ __( 'Margin', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={layout.margin[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "margin", device),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Padding', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={layout.padding[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "padding", device),
            })
          }
        />
        <UnitControl
          className="mb5 mt10"
          label={__("Container Max Width", "section-collection")}
          value={layout.maxWidth}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "maxWidth"),
            })
          }
        />
        <div className="mt10">
          <Bcontrol
            label={__("Chart Border Radius", "section-collection")}
            values={layout?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "borderRadius"),
              })
            }
          />
        </div>
      </PanelBody>
    </>
  );
};

export default General;
