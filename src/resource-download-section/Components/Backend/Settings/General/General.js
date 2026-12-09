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
  const { layout, sectionHeading, tagText } = attributes;
  const { section, container } = layout;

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
        <InputControl
          label={__("Tag Text", "section-collection")}
          placeholder={__("tag...", "section-collection")}
          value={tagText}
          onChange={(value) =>
            setAttributes({
              tagText: updateData(tagText, value),
            })
          }
        />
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
        title={__("Resource Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="resourcesData"
          newItem={{
            title: "UI Kit Pro",
            icon: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 384 512'><path d='M14 95.7924C14 42.8877 56.8878 0 109.793 0H274.161C327.066 0 369.954 42.8877 369.954 95.7924C369.954 129.292 352.758 158.776 326.711 175.897C352.758 193.019 369.954 222.502 369.954 256.002C369.954 308.907 327.066 351.795 274.161 351.795H272.081C247.279 351.795 224.678 342.369 207.666 326.904V415.167C207.666 468.777 163.657 512 110.309 512C57.5361 512 14 469.243 14 416.207C14 382.709 31.1945 353.227 57.2392 336.105C31.1945 318.983 14 289.5 14 256.002C14 222.502 31.196 193.019 57.2425 175.897C31.196 158.776 14 129.292 14 95.7924ZM176.288 191.587H109.793C74.2172 191.587 45.3778 220.427 45.3778 256.002C45.3778 291.44 73.9948 320.194 109.381 320.416C109.518 320.415 109.655 320.415 109.793 320.415H176.288V191.587ZM207.666 256.002C207.666 291.577 236.505 320.417 272.081 320.417H274.161C309.737 320.417 338.576 291.577 338.576 256.002C338.576 220.427 309.737 191.587 274.161 191.587H272.081C236.505 191.587 207.666 220.427 207.666 256.002ZM109.793 351.795C109.655 351.795 109.518 351.794 109.381 351.794C73.9948 352.015 45.3778 380.769 45.3778 416.207C45.3778 451.652 74.6025 480.622 110.309 480.622C146.591 480.622 176.288 451.186 176.288 415.167V351.795H109.793ZM109.793 31.3778C74.2172 31.3778 45.3778 60.2173 45.3778 95.7924C45.3778 131.368 74.2172 160.207 109.793 160.207H176.288V31.3778H109.793ZM207.666 160.207H274.161C309.737 160.207 338.576 131.368 338.576 95.7924C338.576 60.2173 309.737 31.3778 274.161 31.3778H207.666V160.207Z'/></svg>",
            description: "Modern UI kit with 100+ components.",
            category: "design",
            size: "12MB",
            type: "Figma",
            featured: false,
            file: assetUrl( 'images/defaults/b8c7db38-e0e0-4bc3-b0b3-b058cbead4a4.webp' ),
          }}
          ItemSettings={Items}
          title="title"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default General;
