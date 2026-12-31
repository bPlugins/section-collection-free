import { __ } from "@wordpress/i18n";

import {
  Flex,
  FormToggle,
  PanelBody,
  SelectControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";
import Items from "../../items/Items";

const General = ({ attributes, setAttributes, device }) => {
  const { layout, options } = attributes;
  const { section, chartCont } = layout;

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
                device
              ),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Chart Cont Max Width', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={chartCont.maxWidth[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "chartCont",
                "maxWidth",
                device,
              ),
            })
          }
        />
        <div className="mt10">
          <Bcontrol
            label={__("Chart Border Radius", "section-collection")}
            values={chartCont?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "chartCont", "borderRadius"),
              })
            }
          />
        </div>
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Chart Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="chartData"
          newItem={{ label: "Nova", value: 120, color: "#5f6cf0" }}
          ItemSettings={Items}
          title="label"
          design="sortable"
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "section-collection")}
        initialOpen={false}
      >
        <SelectControl
          label={__("Select Type:")}
          value={options?.chartType}
          onChange={(values) =>
            setAttributes({
              options: updateData(options, values, "chartType"),
            })
          }
          options={[
            { value: null, label: __( 'Select a Type', 'section-collection' ), disabled: true },
            { value: "bar", label: __( 'Bar', 'section-collection' ) },
            { value: "line", label: __( 'Line', 'section-collection' ) },
            { value: "pie", label: __( 'Pie', 'section-collection' ) },
            { value: "radar", label: __( 'Radar', 'section-collection' ) },
          ]}
        />
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isGrid}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.isGrid, "isGrid"),
              })
            }
          />
          <p className="mt10">{ __( 'Grid', 'section-collection' ) }</p>
        </Flex>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isDataPanel}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.isDataPanel, "isDataPanel"),
              })
            }
          />
          <p className="mt10">{ __( 'Show Data Panel', 'section-collection' ) }</p>
        </Flex>
      </PanelBody>
    </>
  );
};

export default General;
