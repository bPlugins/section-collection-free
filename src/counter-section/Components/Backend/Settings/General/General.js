import { __ } from '@wordpress/i18n';

import {
  Flex,
  FlexBlock,
  PanelBody,
  __experimentalUnitControl as UnitControl,
  __experimentalNumberControl as NumberControl,
  FlexItem,
  ToggleControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import { updateData } from '../../../../utils/functions';
import Items from '../../items/Items';
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";


const General = ({ attributes, setAttributes, device }) => {
  const { layout, options } = attributes;
  const { section, cards } = layout || {};

  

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
          <Label className="mt0">{__("Icon Size", "section-collection")}</Label>
          <FlexBlock>
            <UnitControl
              value={cards.iconSize}
              onChange={(values) =>
                setAttributes({
                  layout: updateData(layout, values, "cards", "iconSize"),
                })
              }
            />
          </FlexBlock>
        </Flex>
        <Flex className="mb5 mt10">
          <FlexItem>
            <Label className="mt0">{__("Count Duration (ms)", "section-collection")}</Label>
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
        <ToggleControl
          className="mt10"
          label={__("Thousands separators (12,500)", "section-collection")}
          checked={!!options?.separator}
          onChange={(v) => setAttributes({ options: updateData(options, v, "separator") })}
        />
        <ToggleControl
          label={__("Count only once", "section-collection")}
          help={__("Off: the numbers count up again each time the section scrolls back into view.", "section-collection")}
          checked={!!options?.once}
          onChange={(v) => setAttributes({ options: updateData(options, v, "once") })}
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Counter Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="counterData"
          newItem={{
            icon: '<svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 1024 1024" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0 0 42 42h216v494zM504 618H320c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM312 490v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H320c-4.4 0-8 3.6-8 8z"></path></svg>',
            count: 500,
            prefix: "",
            suffix: "+",
            label: __("Projects", "section-collection"),
          }}
          ItemSettings={Items}
          title="label"
          design="sortable"
        />
      </PanelBody>
    </>
  );
}

export default General