import { __ } from '@wordpress/i18n';

import {
  Flex,
  PanelBody,
  FormToggle,
  FlexBlock,
  FlexItem,
  __experimentalUnitControl as UnitControl,
  __experimentalNumberControl as NumberControl,
  SelectControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import { updateData } from '../../../../utils/functions';
import { Device, ItemsPanel, Label, BoxControl } from '../../../../../../../bpl-tools/Components';
import Items from '../../items/Items';
import { assetUrl } from '../../../../../utils/assets';


const General = ({ attributes, setAttributes, device }) => {
  const { layout, options } = attributes || {}
  const { cards, section } = layout || {}

  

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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Card Min Height</Label>
          <Device />
        </Flex>
        <UnitControl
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

        <SelectControl
          className="mt10"
          label={__("Image Shape", "section-collection")}
          value={cards?.ratio || "landscape"}
          options={[
            { value: "landscape", label: __("Landscape (5:4)", "section-collection") },
            { value: "wide", label: __("Wide (16:9)", "section-collection") },
            { value: "square", label: __("Square", "section-collection") },
            { value: "portrait", label: __("Portrait (4:5)", "section-collection") },
            { value: "tall", label: __("Tall (2:3)", "section-collection") },
          ]}
          onChange={(v) => setAttributes({ layout: updateData(layout, v, "cards", "ratio") })}
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{__("Content Max Width", "section-collection")}</Label>
          <FlexBlock>
            <UnitControl
              value={section?.maxWidth || ""}
              placeholder="100%"
              onChange={(v) => setAttributes({ layout: updateData(layout, v, "section", "maxWidth") })}
            />
          </FlexBlock>
        </Flex>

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

        <Flex className="mt10">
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
        <Flex className="mb5 mt10">
          <FlexItem>
            <Label className="mt0">{__("Zoom Duration (s)", "section-collection")}</Label>
          </FlexItem>
          <FlexBlock>
            <NumberControl
              value={options?.animationDuration}
              onChange={(values) =>
                setAttributes({
                  options: updateData(options, values, "animationDuration"),
                })
              }
            />
          </FlexBlock>
        </Flex>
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
            tag: __("Tag", "section-collection"),
            title: __("Card title", "section-collection"),
            image: assetUrl( 'images/defaults/cc0-backlit-keyboard.webp' ),
            url: "",
          }}
          ItemSettings={Items}
          title="tag"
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
            checked={options?.isCardsClick}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.isCardsClick,
                  "isCardsClick"
                ),
              })
            }
          />
          <p className="mt10">{__("Clickable Card", "section-collection")}</p>
        </Flex>
        {options?.isCardsClick && (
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
        )}
      </PanelBody>
    </>
  );
}

export default General