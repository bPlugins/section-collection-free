import { __ } from "@wordpress/i18n";

import {
  Flex,
  FlexBlock,
  FormToggle,
  PanelBody,
  __experimentalInputControl as InputControl,
  __experimentalUnitControl as UnitControl,
  TextareaControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import { updateData } from "../../../../utils/functions";
import { Device, ItemsPanel, Label, BoxControl } from "../../../../../../../bpl-tools/Components";
import Items from "../../items/Items";

const General = ({ attributes, setAttributes, device }) => {
  const { sectionHeader, layout, options } = attributes;
  const { section, cards } = layout || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={sectionHeader?.isHide}
            onChange={() =>
              setAttributes({
                sectionHeader: updateData(
                  sectionHeader,
                  !sectionHeader?.isHide,
                  "isHide"
                ),
              })
            }
          />
          <p className="mt10">{__("Hide Section Header", "section-collection")}</p>
        </Flex>
        {sectionHeader?.isHide !== true && (
          <>
            <InputControl
              placeholder={__("section title...", "section-collection")}
              label={__("Section Title", "section-collection")}
              value={sectionHeader?.title}
              onChange={(value) =>
                setAttributes({
                  sectionHeader: updateData(sectionHeader, value, "title"),
                })
              }
            />
            <TextareaControl
              className="mt10"
              placeholder={__("section description...", "section-collection")}
              label={__("Section Description", "section-collection")}
              value={sectionHeader?.description}
              onChange={(value) =>
                setAttributes({
                  sectionHeader: updateData(
                    sectionHeader,
                    value,
                    "description"
                  ),
                })
              }
            />
          </>
        )}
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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Section Min Height</Label>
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
        /> */}
        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Card Min Height", "section-collection")}</Label>
          <Device />
        </Flex>
        <UnitControl
          value={cards.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "minHeight", device),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Card Width", "section-collection")}</Label>
          <Device />
        </Flex>
        <UnitControl
          value={cards.width[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "width", device),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Logo Max Width", "section-collection")}</Label>
          <FlexBlock>
            <UnitControl
              value={cards?.logoWidth || "150px"}
              onChange={(values) => setAttributes({ layout: updateData(layout, values, "cards", "logoWidth") })}
            />
          </FlexBlock>
        </Flex>
        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Logo Max Height", "section-collection")}</Label>
          <FlexBlock>
            <UnitControl
              value={cards?.logoHeight || "42px"}
              onChange={(values) => setAttributes({ layout: updateData(layout, values, "cards", "logoHeight") })}
            />
          </FlexBlock>
        </Flex>

        <div className="mt10">
          <Bcontrol
            label={__("Card Border Radius", "section-collection")}
            values={cards?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "cards", "borderRadius"),
              })
            }
          />
        </div>

        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Gap", "section-collection")}</Label>
          <FlexBlock>
            <UnitControl
              value={section.gap}
              onChange={(values) =>
                setAttributes({
                  layout: updateData(layout, values, "section", "gap"),
                })
              }
            />
          </FlexBlock>
        </Flex>
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Sponsors", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="sponsors"
          newItem={{
            name: __("Sponsor name", "section-collection"),
            logo: "",
            url: "",
          }}
          ItemSettings={Items}
          title="name"
          design="sortable"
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
                options: updateData(
                  options,
                  !options?.isNewTab,
                  "isNewTab"
                ),
              })
            }
          />
          <p className="mt10">{__("Open links in a new tab", "section-collection")}</p>
        </Flex>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isAnimation}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.isAnimation,
                  "isAnimation"
                ),
              })
            }
          />
          <p className="mt10">{__("Floating animation", "section-collection")}</p>
        </Flex>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isGrayscale !== false}
            onChange={() =>
              setAttributes({
                options: updateData(options, options?.isGrayscale === false, "isGrayscale"),
              })
            }
          />
          <p className="mt10">{__("Grayscale logos until hover", "section-collection")}</p>
        </Flex>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={!!options?.showName}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.showName, "showName"),
              })
            }
          />
          <p className="mt10">{__("Show names under logos", "section-collection")}</p>
        </Flex>
      </PanelBody>
    </>
  );
};

export default General;
