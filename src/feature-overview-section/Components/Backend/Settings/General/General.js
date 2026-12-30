import { __ } from "@wordpress/i18n";

import {
  Flex,
  FormToggle,
  PanelBody,
  __experimentalUnitControl as UnitControl,
  __experimentalInputControl as InputControl,
  Button,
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
  const { layout, options, featureItem } = attributes;
  const { section, featureItems } = layout || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex className="mb5">
          <Label className="mt0">{ __( 'Section Margin', 'section-collection' ) }</Label>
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
          <Label className="mt0">{ __( 'Section Padding', 'section-collection' ) }</Label>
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
          <Label className="mt0">{ __( 'Section Min Height', 'section-collection' ) }</Label>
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

        <Flex className="mb5 mt15">
          <Label className="mt0">{ __( 'Feature Item Margin', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={featureItems.margin[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "featureItems",
                "margin",
                device
              ),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Feature Item Padding', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={featureItems.padding[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "featureItems",
                "padding",
                device
              ),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Feature Item Width', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={featureItems.width[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "featureItems",
                "minHeight",
                device
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Feature Items", "section-collection")}
        initialOpen={false}
      >
        <InlineMediaUpload
          className="mt10"
          label={__("Photo", "section-collection")}
          placeholder={__("photo url...", "section-collection")}
          types={["photo"]}
          value={featureItem?.image}
          onChange={(value) =>
            setAttributes({
              featureItem: updateData(featureItem, value, "image"),
            })
          }
        />
        <SelectControl
          className="mt10"
          label={__("Image Fit", "section-collection")}
          value={featureItem?.imageFit || "contain"}
          options={[
            { value: "contain", label: __("Show the whole image (screenshots)", "section-collection") },
            { value: "cover", label: __("Fill the box (photos)", "section-collection") },
          ]}
          onChange={(value) => setAttributes({ featureItem: updateData(featureItem, value, "imageFit") })}
        />

        {/* Right Section Title */}
        {/* ✅ Right Section Title */}
        <InputControl
          className="mt10"
          label={__("Overview Title", "section-collection")}
          placeholder={__("overview title...", "section-collection")}
          value={featureItem?.rightConts?.title}
          onChange={(value) =>
            setAttributes({
              featureItem: updateData(
                featureItem,
                value,
                "rightConts",
                "title"
              ),
            })
          }
        />

        {/* ✅ Features Section */}
        <div style={{ marginTop: "15px" }}>
          <label
            style={{
              fontWeight: "600",
              display: "block",
              marginBottom: "8px",
            }}
          >
            { __( 'Features', 'section-collection' ) }
          </label>

          {featureItem?.rightConts?.features.map((item, inx) => (
            <div
              key={inx}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                marginBottom: "8px",
              }}
            >
              {/* Feature Input */}
              <InputControl
                style={{ flex: 1 }}
                placeholder={__("Feature...", "section-collection")}
                value={item}
                onChange={(value) => {
                  const newArr = [...featureItem?.rightConts?.features];
                  newArr[inx] = value;
                  const updatedItems = updateData(
                    featureItem,
                    newArr,
                    "rightConts",
                    "features"
                  );
                  setAttributes({ featureItem: updatedItems });
                }}
              />

              {/* Copy Button */}
              <Button
                className="bpl-sc-fos-copy-btn"
                onClick={() => {
                  const newArr = [...featureItem?.rightConts?.features];
                  newArr.splice(
                    inx + 1,
                    0,
                    featureItem?.rightConts?.features[inx]
                  );
                  const updatedItems = updateData(
                    featureItem,
                    newArr,
                    "rightConts",
                    "features"
                  );
                  setAttributes({ featureItem: updatedItems });
                }}
                title={ __( 'Copy', 'section-collection' ) }
              >
                📄
              </Button>

              {/* Delete Button */}
              <Button
                isDestructive
                className="bpl-sc-fos-delete-btn"
                onClick={() => {
                  const newArr = featureItem?.rightConts?.features.filter(
                    (_, i) => i !== inx
                  );
                  const updatedItems = updateData(
                    featureItem,
                    newArr,
                    "rightConts",
                    "features"
                  );
                  setAttributes({ featureItem: updatedItems });
                }}
                title={ __( 'Delete', 'section-collection' ) }
              >
                ❌
              </Button>
            </div>
          ))}

          {/* Add Button */}
          <Button
            className="bpl-sc-fos-add-btn"
            onClick={() => {
              const newArr = [...featureItem?.rightConts?.features, ""];
              const updatedItems = updateData(
                featureItem,
                newArr,
                "rightConts",
                "features"
              );
              setAttributes({ featureItem: updatedItems });
            }}
          >
            {__("Add A New Item", "section-collection")}
          </Button>
        </div>

        {/* ✅ Button Title */}
        <InputControl
          className="mt10"
          label={__("Button Title", "section-collection")}
          placeholder={__("button title...", "section-collection")}
          value={featureItem?.rightConts?.btn?.title}
          onChange={(value) =>
            setAttributes({
              featureItem: updateData(
                featureItem,
                value,
                "rightConts",
                "btn",
                "title"
              ),
            })
          }
        />

        {/* ✅ Button URL */}
        <InputControl
          className="mt10"
          label={__("Button URL", "section-collection")}
          placeholder={__("button url...", "section-collection")}
          value={featureItem?.rightConts?.btn?.url}
          onChange={(value) =>
            setAttributes({
              featureItem: updateData(
                featureItem,
                value,
                "rightConts",
                "btn",
                "url"
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "section-collection")}
        initialOpen={false}
      >
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isNewTab}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.isNewTab, "isNewTab"),
              })
            }
          />
          <p className="mt10">{ __( 'Links Open In New Tab', 'section-collection' ) }</p>
        </Flex>
      </PanelBody>
    </>
  );
};

export default General;
