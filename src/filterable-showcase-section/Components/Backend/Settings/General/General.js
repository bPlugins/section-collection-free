import { __ } from "@wordpress/i18n";
import {
  BoxControl as Bcontrol,
  Flex,
  FormToggle,
  PanelBody,
  TextareaControl,
  RangeControl,
  __experimentalUnitControl as UnitControl,
    __experimentalInputControl as InputControl,
} from "@wordpress/components";
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";
import Items from "../../items/Items";
import { assetUrl } from '../../../../../utils/assets';
const General = ({ attributes, setAttributes, device }) => {
  const { layout, sectionHeading } = attributes;
  const { section, container  } = layout;

  

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={sectionHeading?.status}
            onChange={() =>
              setAttributes({
                sectionHeading: updateData(
                  sectionHeading,
                  !sectionHeading?.status,
                  "status",
                ),
              })
            }
          />
          <p className="mt10">Show Section Header</p>
        </Flex>
        {sectionHeading?.status && (
          <>
            <InputControl
              label={__("Title", "section-collection")}
              placeholder={__("title...", "section-collection")}
              value={sectionHeading?.title}
              onChange={(value) =>
                setAttributes({
                  sectionHeading: updateData(sectionHeading, value, "title"),
                })
              }
            />
            <TextareaControl
              className="mt10 mb10"
              label={__("Description", "section-collection")}
              placeholder={__("description...", "section-collection")}
              value={sectionHeading?.description}
              onChange={(value) =>
                setAttributes({
                  sectionHeading: updateData(
                    sectionHeading,
                    value,
                    "description",
                  ),
                })
              }
            />
          </>
        )}
        <Flex className="mt10 mb5">
          <Label className="mt0">Section Margin</Label>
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
          <Label className="mt0">Section Padding</Label>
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
                device,
              ),
            })
          }
        /> */}
        <UnitControl
          className="mb5 mt10"
          label={__("Container Max Width", "section-collection")}
          value={container.maxWidth}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "container", "maxWidth"),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">Card Min Height</Label>
          <Device />
        </Flex>
        <UnitControl
          value={container.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "container",
                "minHeight",
                device,
              ),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">Gird Columns</Label>
          <Device />
        </Flex>
        <RangeControl
          allowReset
          resetFallbackValue={3}
          step={1}
          withInputField={false}
          marks={[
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
            {
              value: 6,
              label: "6",
            },
          ]}
          value={container?.columns[device]}
          min={1}
          max={6}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "container",
                "columns",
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
        title={__("Showcase Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="data"
          newItem={{
            title: "Portfolio Website",
            description:
              "Modern personal portfolio with smooth animations and responsive layout.",
            category: "web",
            image: assetUrl( 'images/defaults/cc0-bright-office.webp' ),
            btn: {
              text: "View",
              link: "#",
            },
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