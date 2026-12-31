import { __ } from "@wordpress/i18n";

import {
  Flex,
  FormToggle,
  PanelBody,
  PanelRow,
  SelectControl,
  TextareaControl,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
// import { purposeTypeOptions } from '../../../../utils/options';
// import { updateData } from '../../../../utils/functions';
import {
  BButtonGroup,
  BoxControl,
  ColorsControl,
  ItemsPanel,
  Label,
} from "../../../../../../../bpl-tools/Components";
import Items from "../../Panel/Items";
import { themeChange, updateData } from "../../../../utils/functions";
import {
  __experimentalInputControl as InputControl,
  __experimentalNumberControl as NumberControl,
  __experimentalUnitControl as UnitControl,
  __experimentalBoxControl as BoxC,
} from "@wordpress/components";
import {
  emUnit,
  pxUnit,
  remUnit,
  vhUnit,
  vwUnit,
} from "../../../../../../../bpl-tools/utils/options";
import { themeOptions } from "../../../../utils/options";
import { assetUrl } from '../../../../../utils/assets';

const General = ({ attributes, setAttributes, device }) => {
  const { options, layout, selectedTheme } = attributes;

  const {
    sectionBody,
    sectionHeader,
    testimonialBody,
    badge,
    testimonialBody3rdTheme,
  } = layout || {};

  const { margin, padding, colGap, rowGap, width, height, borderRadius } =
    sectionBody || {};

  const { testiBorderRadius, border } = testimonialBody || {};

  const {
    scroll,
    isTagsBottom,
    linkInNewTab,
    fogEffect,
    tagsAlignment,
    simulateTouch,
    slidingSpeed,
    glowEffect,
    keyboardControl,
    navButton,
    adjustContent = "35rem"
  } = options || {};
  

  return (
    <>
      {/* --------------------------- layout setting ---------------------------- */}

      <PanelBody
        className="bPlPanelBody"
        title={__("Layout setting", "section-collection")}
        initialOpen={true}
      >
        <PanelRow>
          <Label className="mt0">{ __( 'Select A Theme', 'section-collection' ) }</Label>
          <SelectControl
            label={__("Select A Theme", "section-collection")}
            hideLabelFromVision
            value={selectedTheme}
            options={themeOptions}
            onChange={(value) =>
              setAttributes(themeChange(value, attributes, device))
            }
          />
        </PanelRow>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={sectionHeader.status}
            onChange={() =>
              setAttributes({
                layout: updateData(
                  layout,
                  !sectionHeader.status,
                  "sectionHeader",
                  "status"
                ),
              })
            }
          />
          <p className="mt10">{ __( 'Section Header', 'section-collection' ) }</p>
        </Flex>

        {sectionHeader.status && (
          <>
            <Flex justify="start" align="center" gap={2}>
              <FormToggle
                checked={badge.status}
                onChange={() =>
                  setAttributes({
                    layout: updateData(
                      layout,
                      !badge.status,
                      "badge",
                      "status"
                    ),
                  })
                }
              />
              <p className="mt10">{ __( 'Badge', 'section-collection' ) }</p>
            </Flex>

            {badge.status && (
              <>
                <InputControl
                  label={__("Badge text", "section-collection")}
                  placeholder={__("badge text...", "section-collection")}
                  value={badge.text}
                  onChange={(value) =>
                    setAttributes({
                      layout: updateData(layout, value, "badge", "text"),
                    })
                  }
                />

                <ColorsControl
                  value={badge.colors}
                  onChange={(value) =>
                    setAttributes({
                      layout: updateData(layout, value, "badge", "colors"),
                    })
                  }
                />
              </>
            )}
            <InputControl
              className="mt5"
              label={__("Title", "section-collection")}
              placeholder={__("title...", "section-collection")}
              value={sectionHeader.title}
              onChange={(value) =>
                setAttributes({
                  layout: updateData(layout, value, "sectionHeader", "title"),
                })
              }
            />
            <TextareaControl
              className="mt5"
              label={__("Sut Title", "section-collection")}
              placeholder={__("sub title...", "section-collection")}
              value={sectionHeader.subtitle}
              onChange={(value) =>
                setAttributes({
                  layout: updateData(
                    layout,
                    value,
                    "sectionHeader",
                    "subtitle"
                  ),
                })
              }
            />
          </>
        )}

        {/* ---------------------- section body setting -------------------- */}

        <UnitControl
          className="mt5"
          label={__("Width", "section-collection")}
          step={1}
          shiftStep={10}
          min={1}
          max={width?.includes("%") ? 100 : undefined}
          value={width}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "width"),
            });
          }}
        />

        <UnitControl
          className="mt5"
          label={__("Height", "section-collection")}
          units={[remUnit(), pxUnit(), vhUnit(), emUnit(), vwUnit()]}
          step={1}
          shiftStep={10}
          min={1}
          value={height}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "height"),
            });
          }}
        />
        <BoxControl
          className="mt5"
          values={margin}
          label={__("Margin", "section-collection")}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "margin"),
            });
          }}
        />

        <BoxControl
          className="mt5"
          values={padding}
          label={__("Padding", "section-collection")}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "padding"),
            });
          }}
        />

        <UnitControl
          className="mt5"
          label={__("Gap Between Column", "section-collection")}
          value={colGap}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "colGap"),
            });
          }}
        />

        <UnitControl
          className="mt5 mb5"
          label={__("Gap Between Row", "section-collection")}
          value={rowGap}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "rowGap"),
            });
          }}
        />
        <BoxC
          resetValues={{
            top: "0px",
            right: "0px",
            bottom: "0px",
            left: "0px",
          }}
          className="mt10"
          values={borderRadius}
          label={__("Border Radius", "section-collection")}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "sectionBody", "borderRadius"),
            });
          }}
        />
        
        {
          selectedTheme === "theme1" && <UnitControl
            className="mt10"
            label={__("Adjust Your Content", "section-collection")}
            help={__("Note: If your content is large, consider increasing the value accordingly.")}
            step={1}
            shiftStep={5}
            value={adjustContent}
            onChange={(value) => {
              setAttributes({
                options: updateData(options, value, "adjustContent"),
              });
            }}
          />
        }

      </PanelBody>

      {/*---------------------- Testimonial Panel -------------------- */}

      <PanelBody
        className="bPlPanelBody"
        title={__("Testimonials", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="testimonials"
          newItem={{
            name: "Maya Lindqvist",
            designation: "Product Design &amp; UX Lead",
            image:
              assetUrl( 'images/defaults/p-32.webp' ),
            content:
              "We started using it to map out our app and website. Really easy to use, and the roadmap shows exactly what is coming next.",
            tags: ["uxdesign", "ux", "webdesing", "uidesign"],
          }}
          ItemSettings={Items}
          itemLabel="Testimonial"
          design="sortable"
        />
      </PanelBody>

      {/* ---------------------- testimonial Body setting  ---------------------*/}

      <PanelBody
        className="bPlPanelBody"
        title={__("Testimonial Setting ", "section-collection")}
        initialOpen={false}
      >
        <BoxControl
          label={__("Padding", "section-collection")}
          values={testimonialBody.padding}
          onChange={(value) => {
            setAttributes({
              layout: updateData(layout, value, "testimonialBody", "padding"),
            });
          }}
        />

        {selectedTheme === "theme2" && (
          <>
            <UnitControl
              className="mt5"
              label={__("Height", "section-collection")}
              value={testimonialBody.height}
              onChange={(value) => {
                setAttributes({
                  layout: updateData(
                    layout,
                    value,
                    "testimonialBody",
                    "height"
                  ),
                });
              }}
            />

            <UnitControl
              className="mt5 mb5"
              label={__("Width", "section-collection")}
              value={testimonialBody.width}
              onChange={(value) => {
                setAttributes({
                  layout: updateData(layout, value, "testimonialBody", "width"),
                });
              }}
            />
          </>
        )}

        {/*-------------------------- only for theme 3 -----------------------*/}

        {selectedTheme === "theme3" && (
          <>
            <UnitControl
              className="mt5"
              label={__("Height", "section-collection")}
              value={testimonialBody3rdTheme.height}
              onChange={(value) => {
                setAttributes({
                  layout: updateData(
                    layout,
                    value,
                    "testimonialBody3rdTheme",
                    "height"
                  ),
                });
              }}
            />

            <UnitControl
              className="mt5 mb5"
              label={__("Width", "section-collection")}
              value={testimonialBody3rdTheme.width}
              min={1}
              step={1}
              max={
                testimonialBody3rdTheme.width?.includes("%") ? 100 : undefined
              }
              onChange={(value) => {
                setAttributes({
                  layout: updateData(
                    layout,
                    value,
                    "testimonialBody3rdTheme",
                    "width"
                  ),
                });
              }}
            />
          </>
        )}

        <BoxC
          className="mt10"
          resetValues={{
            top: "10px",
            right: "10px",
            bottom: "10px",
            left: "10px",
          }}
          values={testiBorderRadius}
          label={__("Border Radius", "section-collection")}
          onChange={(value) => {
            setAttributes({
              layout: updateData(
                layout,
                value,
                "testimonialBody",
                "testiBorderRadius"
              ),
            });
          }}
        />

        <BorderControl
          className="mt5"
          label={__("Border", "section-collection")}
          onChange={(value) =>
            setAttributes({
              layout: updateData(layout, value, "testimonialBody", "border"),
            })
          }
          value={border}
        />
      </PanelBody>

      {/* -------------------------------- options ----------------------------- */}

      <PanelBody
        className="bPlPanelBody"
        title={__("Options ", "section-collection")}
        initialOpen={false}
      >
        {/* only for theme 1 */}

        {selectedTheme === "theme1" && (
          <>
            <Flex className="mt5" justify="start" align="center" gap={2}>
              <FormToggle
                checked={scroll.stopOnHover}
                onChange={() =>
                  setAttributes({
                    options: updateData(
                      options,
                      !scroll.stopOnHover,
                      "scroll",
                      "stopOnHover"
                    ),
                  })
                }
              />
              <p className="mt10">{ __( 'Animation Stop On Hover', 'section-collection' ) }</p>
            </Flex>
            <NumberControl
              label={__("Animation Delay", "section-collection")}
              value={scroll.speed}
              step={10}
              shiftStep={3}
              onChange={(value) =>
                setAttributes({
                  options: updateData(options, value, "scroll", "speed"),
                })
              }
            />
            <Flex justify="start" align="center" gap={2}>
              <FormToggle
                checked={isTagsBottom}
                onChange={() =>
                  setAttributes({
                    options: updateData(options, !isTagsBottom, "isTagsBottom"),
                  })
                }
              />
              <p className="mt10">{ __( 'Show Tags On Bottom', 'section-collection' ) }</p>
            </Flex>
            <BButtonGroup
              options={[
                { label: __( 'Left', 'section-collection' ), value: "left" },
                { label: __( 'Center', 'section-collection' ), value: "center" },
                { label: __( 'Right', 'section-collection' ), value: "right" },
              ]}
              value={tagsAlignment}
              onChange={(value) => {
                setAttributes({
                  options: updateData(options, value, "tagsAlignment"),
                });
              }}
              label={ __( 'Tags Alignment', 'section-collection' ) }
            />
          </>
        )}

        {/* only for theme 2 and theme 3 */}

        {selectedTheme === "theme2" ||
          (selectedTheme === "theme3" && (
            <>
              <Flex className="mt5" justify="start" align="center" gap={2}>
                <FormToggle
                  checked={simulateTouch}
                  onChange={() =>
                    setAttributes({
                      options: updateData(
                        options,
                        !simulateTouch,
                        "simulateTouch"
                      ),
                    })
                  }
                />
                <p className="mt10">{ __( 'Simulate Touch', 'section-collection' ) }</p>
              </Flex>
              <p>{ __( 'Simulate Touch only work on Frontend', 'section-collection' ) }</p>

              <NumberControl
                label={__("Sliding Delay (ms)", "section-collection")}
                value={slidingSpeed}
                step={100}
                shiftStep={10}
                onChange={(value) =>
                  setAttributes({
                    options: updateData(options, value, "slidingSpeed"),
                  })
                }
              />
            </>
          ))}

        {/* only for theme 2 */}
        {selectedTheme === "theme2" && (
          <Flex className="mt5" justify="start" align="center" gap={2}>
            <FormToggle
              checked={glowEffect}
              onChange={() =>
                setAttributes({
                  options: updateData(options, !glowEffect, "glowEffect"),
                })
              }
            />
            <p className="mt10">{ __( 'Glow Effect', 'section-collection' ) }</p>
          </Flex>
        )}

        {/* only for theme 3 */}
        {selectedTheme === "theme3" && (
          <>
            <Flex justify="start" align="center" gap={2}>
              <FormToggle
                checked={navButton}
                onChange={() =>
                  setAttributes({
                    options: updateData(options, !navButton, "navButton"),
                  })
                }
              />
              <p className="mt10">{ __( 'Show Navigation Button', 'section-collection' ) }</p>
            </Flex>
            <Flex justify="start" align="center" gap={2}>
              <FormToggle
                checked={keyboardControl}
                onChange={() =>
                  setAttributes({
                    options: updateData(
                      options,
                      !keyboardControl,
                      "keyboardControl"
                    ),
                  })
                }
              />
              <p className="mt10">{ __( 'Slides Control With Keyboard', 'section-collection' ) }</p>
            </Flex>
          </>
        )}

        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={linkInNewTab}
            onChange={() =>
              setAttributes({
                options: updateData(options, !linkInNewTab, "linkInNewTab"),
              })
            }
          />
          <p className="mt10">{ __( 'Links Open In New Tab', 'section-collection' ) }</p>
        </Flex>
        {(selectedTheme === "theme1" || selectedTheme === "theme2") && (
          <Flex justify="start" align="center" gap={2}>
            <FormToggle
              checked={fogEffect}
              onChange={() =>
                setAttributes({
                  options: updateData(options, !fogEffect, "fogEffect"),
                })
              }
            />
            <p className="mt10">{ __( 'Fog Effect', 'section-collection' ) }</p>
          </Flex>
        )}
      </PanelBody>
    </>
  );
};

export default General;
