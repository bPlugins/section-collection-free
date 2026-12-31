import { __ } from '@wordpress/i18n';
import {
  Flex,
  FormToggle,
  PanelBody,
  TextareaControl,
  TextControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import {
  BoxControl,
  Device,
  Label,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from '../../../../utils/functions';


const General = ({ attributes, setAttributes, device }) => {
  const { layout, options, tasks = [], texts = {} } = attributes;
  const { section, container } = layout;
  

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex className="mt10 mb5">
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
          <Label className="mt0">{ __( 'Chart Cont Max Width', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={container.maxWidth[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "container",
                "maxWidth",
                device,
              ),
            })
          }
        />
        <div className="mt10">
          <Bcontrol
            label={__("Chart Border Radius", "section-collection")}
            values={container?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "container", "borderRadius"),
              })
            }
          />
        </div>
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Starting list", "section-collection")}
        initialOpen={false}
      >
        <TextareaControl
          label={__("Items (one per line)", "section-collection")}
          help={__("Start a line with [x] to show it as already done. Visitors can tick, add and remove items; their changes are kept in their own browser.", "section-collection")}
          value={tasks.map((t) => (t.completed ? "[x] " : "") + t.text).join("\n")}
          rows={6}
          onChange={(val) =>
            setAttributes({
              tasks: val
                .split("\n")
                .map((line) => line.trim())
                .filter(Boolean)
                .map((line) => ({ text: line.replace(/^\[x\]\s*/i, ""), completed: /^\[x\]/i.test(line) })),
            })
          }
        />
        <TextControl
          label={__("Input placeholder", "section-collection")}
          value={texts?.inputPlaceholder || ""}
          onChange={(val) => setAttributes({ texts: updateData(texts, val, "inputPlaceholder") })}
        />
        <TextControl
          label={__("Add button text", "section-collection")}
          value={texts?.addButton || ""}
          onChange={(val) => setAttributes({ texts: updateData(texts, val, "addButton") })}
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "section-collection")}
        initialOpen={false}
      >
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isStatPanel}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.isStatPanel,
                  "isStatPanel",
                ),
              })
            }
          />
          <p className="mt10">{ __( 'Stat Panel', 'section-collection' ) }</p>
        </Flex>
        {options?.isStatPanel && (
          <Flex justify="start" align="center" gap={2}>
            <FormToggle
              checked={options?.isNotice}
              onChange={() =>
                setAttributes({
                  options: updateData(options, !options?.isNotice, "isNotice"),
                })
              }
            />
            <p className="mt10">{ __( 'Notice Box', 'section-collection' ) }</p>
          </Flex>
        )}
      </PanelBody>
    </>
  );
}

export default General