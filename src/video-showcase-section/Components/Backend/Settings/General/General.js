import { __ } from '@wordpress/i18n';

import {
  Flex,
  FormToggle,
  __experimentalInputControl as InputControl,
  PanelBody,
  TextareaControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BoxControl as Bcontrol } from '../../../../../utils/wpComponents';

import {
  BoxControl,
  Device,
  InlineMediaUpload,
  Label,
} from "../../../../../../../bpl-tools/Components";

import { updateData } from '../../../../utils/functions';


const General = ({ attributes, setAttributes, device }) => {
  const { sectionHeader, layout, data } = attributes;
  const { section, videoCont } = layout;


  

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
        <InlineMediaUpload
          label={__("Video URL", "section-collection")}
          placeholder={__("video url...", "section-collection")}
          value={data?.videoURL}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "videoURL"),
            })
          }
        />

        <InlineMediaUpload
          className='mt10'
          label={__("Thumbnail URL", "section-collection")}
          placeholder={__("thumbnail...", "section-collection")}
          value={data?.thumbnail}
          onChange={(value) =>
            setAttributes({
              data: updateData(data, value, "thumbnail"),
            })
          }
        />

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
          <Label className="mt0">{ __( 'Video Container Max Width', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={videoCont.maxWidth[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "videoCont", "maxWidth", device),
            })
          }
        />
        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Video Container Height', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <UnitControl
          value={videoCont.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "videoCont", "minHeight", device),
            })
          }
        />

        <div className="mt10">
          <Bcontrol
            label={__("Border Radius", "section-collection")}
            values={videoCont?.borderRadius}
            onChange={(values) =>
              setAttributes({
                layout: updateData(layout, values, "videoCont", "borderRadius"),
              })
            }
          />
        </div>
      </PanelBody>
    </>
  );
}

export default General