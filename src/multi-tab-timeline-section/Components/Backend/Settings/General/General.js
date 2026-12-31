import { __ } from "@wordpress/i18n";

import {
  Flex,
  FormToggle,
  __experimentalInputControl as InputControl,
  PanelBody,
  TextareaControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";
import Items from "../../items/Items";

const General = ({ attributes, setAttributes, device }) => {
  const { layout, sectionHeader } = attributes;
  const { section } = layout;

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
                  "status",
                ),
              })
            }
          />
          <p className="mt10">{ __( 'Show Section Header', 'section-collection' ) }</p>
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
                    "description",
                  ),
                })
              }
            />
          </>
        )}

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
          <Label className="mt0">{ __( 'Container Max Width', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={section.maxWidth[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "section", "maxWidth", device),
            })
          }
        />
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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Card Width</Label>
          <Device />
        </Flex>
        <UnitControl
          value={cards.width[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "width", device),
            })
          }
        /> */}

        {/* <div className="mt10">
          <Bcontrol
            label={__("Border Radius", "section-collection")}
            values={cards?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "cards", "borderRadius"),
              })
            }
          />
        </div> */}

        {/* <FlexBlock className="mb5 mt10">
          <Label className="mt0">Gap</Label>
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
        </FlexBlock> */}
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Timeline Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="data"
          newItem={{
            tabName: "New",
            icon: "code",
            cards: [
              {
                year: "2019",
                title: "Company Founded",
                description:
                  "We started our journey with a small but passionate team, driven by a vision to create innovative solutions.",
                icon: "building",
              }
            ],
          }}
          ItemSettings={Items}
          title="tabName"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default General;
