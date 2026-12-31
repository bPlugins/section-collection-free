import { __ } from '@wordpress/i18n';

import {
  Flex,
  FormToggle,
  PanelBody,
  __experimentalInputControl as InputControl,
  TextareaControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';
import {
  BoxControl,
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from '../../../../utils/functions';
import Items from '../../Items/Items';
import { assetUrl } from '../../../../../utils/assets';

const General = ({ attributes, setAttributes, device }) => {
  const { layout, options, heading } = attributes;
  const { section, imageContainer } = layout;

  

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <p className="bpsc-storytelling-warning">
          { __( 'Note: Some effects may not be visible in the editor and only appear on the view page.', 'section-collection' ) }
        </p>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={heading?.status}
            onChange={() =>
              setAttributes({
                heading: updateData(heading, !heading?.status, "status"),
              })
            }
          />
          <p className="mt10">{ __( 'Show Section Header', 'section-collection' ) }</p>
        </Flex>
        {heading?.status && (
          <>
            <InputControl
              label={__("Title", "section-collection")}
              placeholder={__("title...", "section-collection")}
              value={heading?.title}
              onChange={(value) =>
                setAttributes({
                  heading: updateData(heading, value, "title"),
                })
              }
            />
            <TextareaControl
              className="mt10 mb10"
              label={__("Description", "section-collection")}
              placeholder={__("description...", "section-collection")}
              value={heading?.description}
              onChange={(value) =>
                setAttributes({
                  heading: updateData(heading, value, "description"),
                })
              }
            />
          </>
        )}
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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Section Min Height</Label>
          <Device />
        </Flex> */}
        {/* <UnitControl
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
        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Image Width</Label>
          <Device />
        </Flex>
        <UnitControl
          value={imageContainer.width[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "imageContainer",
                "width",
                device,
              ),
            })
          }
        /> */}
        <div className="mt10">
          <Bcontrol
            label={__("Image Border Radius", "section-collection")}
            values={imageContainer?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(
                  layout,
                  values,
                  "imageContainer",
                  "borderRadius",
                ),
              })
            }
          />
        </div>
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Story Data", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="storyData"
          newItem={{
            chapter: "CHAPTER I · EMBERS OF MEMORY",
            title: "The Forgotten Library",
            description:
              "Beneath the roots of an ancient oak, a library slumbered. Its books did not collect dust — they collected forgotten dreams. Elara stumbled upon a hidden trapdoor while chasing a firefly, and the scent of old parchment and rain embraced her.",
            quote:
              '"Every volume whispered a story no living soul remembered. But the oldest one called her name."',
            imageUrl:
              assetUrl( 'images/defaults/storytelling1.webp' ),
            alt: "Forgotten Library",
            overlay: "✦ ancient archives ✦",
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
            checked={options?.isDownArrow}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.isDownArrow,
                  "isDownArrow",
                ),
              })
            }
          />
          <p className="mt10">{ __( 'Show Arrow', 'section-collection' ) }</p>
        </Flex>
      </PanelBody>
    </>
  );
}

export default General