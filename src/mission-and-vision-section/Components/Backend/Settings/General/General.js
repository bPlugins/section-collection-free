import { __ } from "@wordpress/i18n";

import {
  Flex,
  FlexBlock,
  PanelBody,
  __experimentalUnitControl as UnitControl,
  __experimentalInputControl as InputControl,
  TextareaControl,
  FormToggle,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import { updateData } from "../../../../utils/functions";
import {
  Device,
  Label,
  BoxControl,
  ItemsPanel,
} from "../../../../../../../bpl-tools/Components";
import Items from "../../Items/Items";

const General = ({ attributes, setAttributes, device }) => {
  const { layout, options, sectionHeader } = attributes;
  const { section, cards } = layout;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={sectionHeader?.status}
            onChange={() =>
              setAttributes({
                sectionHeader: updateData(
                  sectionHeader,
                  !sectionHeader?.status,
                  "status"
                ),
              })
            }
          />
          <p className="mt10">{__("Show Section Header", "section-collection")}</p>
        </Flex>
        {sectionHeader?.status && (
          <>
            <InputControl
              label={__("Title", "section-collection")}
              placeholder={__("title...", "section-collection")}
              value={sectionHeader?.title}
              onChange={(value) =>
                setAttributes({
                  sectionHeader: updateData(sectionHeader, value, "title"),
                })
              }
            />
            <TextareaControl
              className="mt10 mb10"
              label={__("Description", "section-collection")}
              placeholder={__("description...", "section-collection")}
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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Card Min Height</Label>
          <Device />
        </Flex> */}
        {/* <UnitControl
          value={cards.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "minHeight", device),
            })
          }
        /> */}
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

        <div className="mt10">
          <Bcontrol
            label={__("Border Radius", "section-collection")}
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
        title={__("Cards", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="cardsData"
          newItem={{
            icon: "🎯",
            title: "Our Mission",
            description:
              "Our mission is to deliver high-quality, scalable, and user-focused solutions that empower businesses to grow, innovate, and succeed in the digital world.",
            isClickAble: false,
            url: "",
          }}
          ItemSettings={Items}
          title="title"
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
                options: updateData(options, !options?.isNewTab, "isNewTab"),
              })
            }
          />
          <p className="mt10">{__("Open links in a new tab", "section-collection")}</p>
        </Flex>
      </PanelBody>
    </>
  );
};

export default General;
