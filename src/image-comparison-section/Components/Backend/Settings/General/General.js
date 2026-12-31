import { __ } from '@wordpress/i18n';
import {
  Flex,
  FlexBlock,
  FormToggle,
  PanelBody,
  RangeControl,
  __experimentalInputControl as InputControl,
  TextareaControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import { updateData } from "../../../../utils/functions";
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import Items from '../../items/Items';
import { assetUrl } from '../../../../../utils/assets';

const colMarks = [
  {
    value: 0,
    label: "0",
  },
  {
    value: 1,
    label: "1",
  },
  {
    value: 2,
    label: "2",
  },
  {
    value: 3,
    label: "3",
  },
  {
    value: 4,
    label: "4",
  },
  {
    value: 5,
    label: "5",
  },
];

const General = ({ attributes, setAttributes, device }) => {
  const { layout, sectionHeader } = attributes;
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
                device,
              ),
            })
          }
        />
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
        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Columns', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <RangeControl
          className="mt10"
          allowReset
          resetFallbackValue={3}
          step={1}
          withInputField={false}
          separatorType="none"
          isShiftStepEnabled
          marks={colMarks}
          railColor="#76adff"
          value={cards?.gridCols[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "gridCols", device),
            })
          }
          min={1}
          max={5}
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Column Gap', 'section-collection' ) }</Label>
          <FlexBlock>
            <UnitControl
              value={cards.colGap}
              onChange={(values) =>
                setAttributes({
                  layout: updateData(layout, values, "cards", "colGap"),
                })
              }
            />
          </FlexBlock>
        </Flex>
        <UnitControl
          label={ __( 'Card Min Height', 'section-collection' ) }
          value={cards.cardsMinHeight}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "cards", "cardsMinHeight"),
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
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Cards Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="cards"
          newItem={{
            beforeSrc:
              assetUrl( 'images/defaults/cc0-desert-road.webp' ),
            afterSrc:
              assetUrl( 'images/defaults/cc0-turquoise-lake.webp' ),
            title: "Detail Cleanup",
            text: "Multiple sliders on one page are supported.",
            initialValue: 50,
            leftLabel: "Before",
            rightLabel: "After",
          }}
          ItemSettings={Items}
          title="title"
          design="sortable"
        />
      </PanelBody>
    </>
  );
}

export default General