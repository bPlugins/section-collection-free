import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  TextareaControl,
  TextControl,
  ToggleControl,
  SelectControl,
} from "@wordpress/components";
import { updateData } from "../../../../utils/functions";
import {
  IconLibrary,
  InlineMediaUpload,
  Label,
} from "../../../../../../../bpl-tools/Components";

const General = ({ attributes, setAttributes }) => {
  const { featureDetails } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Feature Details", "section-collection")}
        initialOpen={true}
      >
        <InlineMediaUpload
          value={featureDetails?.img}
          onChange={(v) =>
            setAttributes({
              featureDetails: updateData(featureDetails, v, "img"),
            })
          }
        />
        <SelectControl
          className="mt10"
          label={__("Image Fit", "section-collection")}
          value={featureDetails?.imageFit || "contain"}
          options={[
            { value: "contain", label: __("Show the whole image", "section-collection") },
            { value: "cover", label: __("Fill the box (crops the edges)", "section-collection") },
          ]}
          onChange={(v) => setAttributes({ featureDetails: updateData(featureDetails, v, "imageFit") })}
        />

        <Label className="mt10 ">{ __( 'Heading', 'section-collection' ) } </Label>

        <TextControl
          placeholder={ __( 'heading...', 'section-collection' ) }
          value={featureDetails?.heading}
          onChange={(v) =>
            setAttributes({
              featureDetails: updateData(featureDetails, v, "heading"),
            })
          }
        />

        <TextareaControl
          label={__("Description", "section-collection")}
          placeholder={ __( 'description...', 'section-collection' ) }
          value={featureDetails?.description}
          onChange={(v) =>
            setAttributes({
              featureDetails: updateData(featureDetails, v, "description"),
            })
          }
        />

        <Label>
          {" "}
          { __( 'Button Show', 'section-collection' ) }{" "}
          <ToggleControl
            // help={ true ? 'Has fixed background.' : 'No fixed background.' }
            checked={featureDetails?.isButtonExist}
            onChange={() =>
              setAttributes({
                featureDetails: updateData(
                  featureDetails,
                  !featureDetails?.isButtonExist,
                  "isButtonExist"
                ),
              })
            }
          />
        </Label>

        {featureDetails?.isButtonExist && (
          <>
            <TextControl
              label={__("Button Text", "section-collection")}
              value={featureDetails?.button?.text}
              onChange={(v) =>
                setAttributes({
                  featureDetails: updateData(
                    featureDetails,
                    v,
                    "button",
                    "text"
                  ),
                })
              }
            />
            <TextControl
              label={__("Button URL", "section-collection")}
              value={featureDetails?.button?.link}
              onChange={(v) =>
                setAttributes({
                  featureDetails: updateData(
                    featureDetails,
                    v,
                    "button",
                    "link"
                  ),
                })
              }
            />

            <IconLibrary
              label={__("Button Icon", "section-collection")}
              value={featureDetails?.button?.logo}
              onChange={(v) =>
                setAttributes({
                  featureDetails: updateData(
                    featureDetails,
                    v,
                    "button",
                    "logo"
                  ),
                })
              }
            />

            <Label>
              { __( 'URL Open in new tab', 'section-collection' ) }{" "}
              <ToggleControl
                checked={featureDetails?.button?.isOpenNewTab}
                onChange={() =>
                  setAttributes({
                    featureDetails: updateData(
                      featureDetails,
                      !featureDetails?.button?.isOpenNewTab,
                      "button",
                      "isOpenNewTab"
                    ),
                  })
                }
              />
            </Label>
          </>
        )}
      </PanelBody>
    </>
  );
};

export default General;
