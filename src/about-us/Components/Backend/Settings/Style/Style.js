import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  RangeControl,
  PanelRow,
  ToggleControl,
} from "@wordpress/components";
import { BorderBoxControl } from '../../../../../utils/wpComponents';
import {
  ColorControl,
  ColorsControl,
  Device,
  Label,
  Typography,
  BoxControl,
  Background,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes, device }) => {
  const { styles, themeSl, about } = attributes;
  const { items, heading } = styles || {};
  const { button } = heading || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("About Heading", "section-collection")}
        initialOpen={true}
      >
        <PanelRow>
          <Label className="">{__("Badge Icon Size", "section-collection")}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={button?.icon?.size?.[device]}
          onChange={(value) => {
            setAttributes({
              styles: updateData(
                styles,
                value,
                "heading",
                "button",
                "icon",
                "size",
                device
              ),
            });
          }}
          min={10}
          max={300}
          step={1}
        />

        <div style={{ marginTop: "20px" }}></div>

        <ColorControl
          label={__("Badge Icon Color", "section-collection")}
          value={button?.icon?.color}
          onChange={(newColor) =>
            setAttributes({
              styles: updateData(
                styles,
                newColor,
                "heading",
                "button",
                "icon",
                "color"
              ),
            })
          }
          defaultColor={button?.icon?.color}
        />

        <div style={{ marginTop: "20px" }}></div>

        <Typography
          label={__("Badge Typography", "section-collection")}
          value={button?.typography}
          onChange={(newTypo) => {
            setAttributes({
              styles: updateData(
                styles,
                newTypo,
                "heading",
                "button",
                "typography"
              ),
            });
          }}
          defaultTypo={button?.typography}
        />

        <div style={{ marginTop: "20px" }}></div>

        <ColorsControl
          label={__("Badge Colors", "section-collection")}
          value={button?.bgColor?.normal}
          onChange={(value) => {
            setAttributes({
              styles: updateData(
                styles,
                value,
                "heading",
                "button",
                "bgColor",
                "normal"
              ),
            });
          }}
        />

        <div style={{ marginTop: "20px" }}></div>

        {themeSl === "themeOne" && (
          <>
            <ColorsControl
              label={__("Badge Hover Colors", "section-collection")}
              value={button?.bgColor?.hover}
              onChange={(value) => {
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "heading",
                    "button",
                    "bgColor",
                    "hover"
                  ),
                });
              }}
            />
          </>
        )}

        <div style={{ marginTop: "20px" }}></div>

        <BorderBoxControl
          label={__("Badge Border", "section-collection")}
          value={button?.border}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "heading", "button", "border"),
            })
          }
        />

        <div style={{ marginTop: "20px" }}></div>

        <BoxControl
          label={__("Badge Padding", "section-collection")}
          values={button?.padding}
          onChange={(values) => {
            setAttributes({
              styles: {
                ...styles,
                heading: {
                  ...heading,
                  button: { ...button, padding: values },
                },
              },
            });
          }}
        />

        <div style={{ marginTop: "20px" }}></div>

        <BoxControl
          label={__("Badge Margin", "section-collection")}
          values={button?.margin}
          onChange={(values) => {
            setAttributes({
              styles: {
                ...styles,
                heading: {
                  ...heading,
                  button: { ...button, margin: values },
                },
              },
            });
          }}
        />

        <div style={{ marginTop: "20px" }}></div>

        <BoxControl
          label={__("Badge Border Radius", "section-collection")}
          values={button?.borderRadius}
          onChange={(values) =>
            setAttributes({
              styles: {
                ...styles,
                heading: {
                  ...heading,
                  button: { ...button, borderRadius: values },
                },
              },
            })
          }
        />

        <div style={{ marginTop: "20px" }}></div>

        <PanelRow>
          <Label className="">{__("Badge Icon Spacing", "section-collection")}</Label>
          <Device />
        </PanelRow>
        <RangeControl
          value={button?.iconTextGap?.[device]}
          onChange={(value) => {
            setAttributes({
              styles: updateData(
                styles,
                value,
                "heading",
                "button",
                "iconTextGap",
                device
              ),
            });
          }}
          min={-10}
          max={100}
          step={1}
        />

        <div style={{ marginTop: "20px" }}></div>

        <Typography
          label={__("Title Typography", "section-collection")}
          value={heading?.title?.typography}
          onChange={(newTypo) => {
            setAttributes({
              styles: updateData(
                styles,
                newTypo,
                "heading",
                "title",
                "typography"
              ),
            });
          }}
          defaultTypo={heading?.title?.typography}
        />

        <div style={{ marginTop: "20px" }}></div>

        <ColorControl
          label={__("Title Color")}
          value={heading?.title?.color}
          onChange={(newColor) =>
            setAttributes({
              styles: updateData(styles, newColor, "heading", "title", "color"),
            })
          }
          defaultColor={heading?.title?.color}
        />

        <div style={{ marginTop: "20px" }}></div>

        {(themeSl === "themeThree" || themeSl === "themeFour") && (
          <>
            <Typography
              label={__("Description Typography", "section-collection")}
              value={heading?.description?.typography}
              onChange={(newTypo) => {
                setAttributes({
                  styles: updateData(
                    styles,
                    newTypo,
                    "heading",
                    "description",
                    "typography"
                  ),
                });
              }}
              defaultTypo={heading?.description?.typography}
            />

            <div style={{ marginTop: "20px" }}></div>

            <ColorControl
              label={__("Description Color")}
              value={heading?.description?.color}
              onChange={(newColor) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    newColor,
                    "heading",
                    "description",
                    "color"
                  ),
                })
              }
              defaultColor={heading?.description?.color}
            />
          </>
        )}

        <div style={{ marginTop: "20px" }}></div>

        {(themeSl === "themeOne" || themeSl === "themeFour") && (
          <>
            <PanelRow>
              <Label className="">{__("Image Width", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={heading?.layout?.image?.[device]?.width}
              onChange={(value) => {
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "heading",
                    "layout",
                    "image",
                    device,
                    "width"
                  ),
                });
              }}
              min={0}
              max={660}
              step={1}
            />

            <div style={{ marginTop: "20px" }}></div>

            <PanelRow>
              <Label className="">{__("Image Height", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={heading?.layout?.image?.[device]?.height}
              onChange={(value) => {
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "heading",
                    "layout",
                    "image",
                    device,
                    "height"
                  ),
                });
              }}
              min={0}
              max={660}
              step={1}
            />
          </>
        )}

        <div style={{ marginTop: "20px" }}></div>

        {themeSl === "themeOne" && (
          <>
            <PanelRow>
              <Label className="">{__("Section Padding", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <RangeControl
              value={heading?.layout?.sectionPadding?.[device]}
              onChange={(value) => {
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "heading",
                    "layout",
                    "sectionPadding",
                    device
                  ),
                });
              }}
              min={0}
              max={2000}
              step={1}
              defaultValue={heading?.layout?.sectionPadding?.[device]}
            />
          </>
        )}

        <div style={{ marginTop: "20px" }}></div>

        {(themeSl === "themeTwo" || themeSl === "themeThree") && (
          <BoxControl
            label={__("Image Border Radius", "section-collection")}
            values={heading?.layout?.image?.borderRadius}
            onChange={(values) =>
              setAttributes({
                styles: updateData(
                  styles,
                  values,
                  "heading",
                  "layout",
                  "image",
                  "borderRadius"
                ),
              })
            }
          />
        )}

        <div style={{ marginTop: "20px" }}></div>

        <ToggleControl
          label={__("Reverse Row Order", "section-collection")}
          checked={heading?.layout?.rowDirection}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "heading",
                "layout",
                "rowDirection"
              ),
            })
          }
        />
      </PanelBody>

      {(themeSl === "themeOne" ||
        themeSl === "themeTwo" ||
        themeSl === "themeFour") && (
        <PanelBody
          className="bPlPanelBody"
          title={__("About Items", "section-collection")}
          initialOpen={false}
        >
          <Typography
            label={ __( 'Title Typography', 'section-collection' ) }
            value={items?.title?.typography}
            onChange={(newTypo) => {
              setAttributes({
                styles: updateData(
                  styles,
                  newTypo,
                  "items",
                  "title",
                  "typography"
                ),
              });
            }}
          />

          <div style={{ marginTop: "20px" }}></div>

          <ColorControl
            label={__("Title Color", "section-collection")}
            value={items?.title?.color}
            onChange={(newColor) =>
              setAttributes({
                styles: updateData(styles, newColor, "items", "title", "color"),
              })
            }
            defaultColor={items?.title?.color}
          />

          <div style={{ marginTop: "20px" }}></div>

          <Typography
            label={__("Description Typography", "section-collection")}
            value={items?.description?.typography}
            onChange={(newTypo) => {
              setAttributes({
                styles: updateData(
                  styles,
                  newTypo,
                  "items",
                  "description",
                  "typography"
                ),
              });
            }}
          />

          <div style={{ marginTop: "20px" }}></div>

          <ColorControl
            label={__("Description Color", "section-collection")}
            value={items?.description?.color}
            onChange={(newColor) =>
              setAttributes({
                styles: updateData(
                  styles,
                  newColor,
                  "items",
                  "description",
                  "color"
                ),
              })
            }
            defaultColor={items?.description?.color}
          />

          <div style={{ marginTop: "20px" }}></div>

          {(themeSl === "themeTwo" || themeSl === "themeFour") && (
            <>
              <PanelRow>
                <Label className="">{__("Icons Size", "section-collection")}</Label>
                <Device />
              </PanelRow>
              <RangeControl
                value={items?.icon?.size?.[device]}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "size",
                      device
                    ),
                  });
                }}
                min={0}
                max={300}
                step={1}
              />
            </>
          )}

          <div style={{ marginTop: "20px" }}></div>

          {themeSl === "themeTwo" && (
            <ColorControl
              label={__("Icons Color", "section-collection")}
              value={items?.icon?.color}
              onChange={(newColor) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    newColor,
                    "items",
                    "icon",
                    "color"
                  ),
                })
              }
            />
          )}

          <div style={{ marginTop: "20px" }}></div>

          {themeSl === "themeFour" && (
            <>
              <BorderBoxControl
                label={__("Icons Border", "section-collection")}
                value={items?.icon?.border}
                onChange={(values) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      values,
                      "items",
                      "icon",
                      "border"
                    ),
                  })
                }
              />

              <div style={{ marginTop: "20px" }}></div>

              <ColorsControl
                label={__("Icons Bg Color", "section-collection")}
                value={items?.icon?.bgColor?.normal}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "bgColor",
                      "normal"
                    ),
                  });
                }}
              />

              <div style={{ marginTop: "20px" }}></div>

              <ColorsControl
                label={__("Icons Bg Hover Color", "section-collection")}
                value={items?.icon?.bgColor?.hover}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "bgColor",
                      "hover"
                    ),
                  });
                }}
              />

              <div style={{ marginTop: "20px" }}></div>

              <PanelRow>
                <Label className="">
                  {__("Icons Bg Width/Hight", "section-collection")}
                </Label>
                <Device />
              </PanelRow>
              <RangeControl
                value={items?.icon?.iconBgSize?.[device]}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "iconBgSize",
                      device
                    ),
                  });
                }}
                min={0}
                max={300}
                step={1}
              />

              <div style={{ marginTop: "20px" }}></div>

              <BoxControl
                label={__("Icons Border Radius", "section-collection")}
                values={items?.icon?.borderRadius}
                onChange={(values) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      values,
                      "items",
                      "icon",
                      "borderRadius"
                    ),
                  })
                }
              />
            </>
          )}

          <div style={{ marginTop: "20px" }}></div>

          {themeSl === "themeOne" && (
            <>
              <PanelRow>
                <Label className="">{__("Icons Size Width", "section-collection")}</Label>
                <Device />
              </PanelRow>
              <RangeControl
                value={items?.icon?.size?.[device]?.width}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "size",
                      device,
                      "width"
                    ),
                  });
                }}
                min={0}
                max={300}
                step={1}
              />

              <div style={{ marginTop: "20px" }}></div>

              <PanelRow>
                <Label className="">
                  {__("Icons Size Height", "section-collection")}
                </Label>
                <Device />
              </PanelRow>
              <RangeControl
                value={items?.icon?.size?.[device]?.height}
                onChange={(value) => {
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "icon",
                      "size",
                      device,
                      "height"
                    ),
                  });
                }}
                min={0}
                max={300}
                step={1}
              />

              <div style={{ marginTop: "20px" }}></div>

              <ColorControl
                label={__("Separator Color", "section-collection")}
                value={items?.separator?.color}
                onChange={(newColor) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      newColor,
                      "items",
                      "separator",
                      "color"
                    ),
                  })
                }
                defaultColor={items?.separator?.color}
              />

              <div style={{ marginTop: "20px" }}></div>

              <RangeControl
                label={__("Separator Width", "section-collection")}
                value={items?.separator?.width}
                onChange={(value) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "items",
                      "separator",
                      "width"
                    ),
                  })
                }
                min={0}
                max={10}
                step={1}
              />
            </>
          )}
        </PanelBody>
      )}

      {themeSl === "themeThree" && (
        <PanelBody
          className="bPlPanelBody"
          title={__("About Item", "section-collection")}
          initialOpen={false}
        >
          <Typography
            label={ __( 'Title Typography', 'section-collection' ) }
            value={styles?.item?.title?.typography}
            onChange={(newTypo) => {
              setAttributes({
                styles: updateData(
                  styles,
                  newTypo,
                  "item",
                  "title",
                  "typography"
                ),
              });
            }}
          />

          <div style={{ marginTop: "20px" }}></div>

          <ColorControl
            label={__("Title Color", "section-collection")}
            value={styles?.item?.title?.color}
            onChange={(newColor) =>
              setAttributes({
                styles: updateData(styles, newColor, "item", "title", "color"),
              })
            }
            defaultColor={styles?.item?.title?.color}
          />

          <div style={{ marginTop: "20px" }}></div>

          <Typography
            label={__("Description Typography", "section-collection")}
            value={styles?.item?.description?.typography}
            onChange={(newTypo) => {
              setAttributes({
                styles: updateData(
                  styles,
                  newTypo,
                  "item",
                  "description",
                  "typography"
                ),
              });
            }}
          />

          <div style={{ marginTop: "20px" }}></div>

          <ColorControl
            label={__("Description Color", "section-collection")}
            value={styles?.item?.description?.color}
            onChange={(newColor) =>
              setAttributes({
                styles: updateData(
                  styles,
                  newColor,
                  "item",
                  "description",
                  "color"
                ),
              })
            }
            defaultColor={styles?.item?.description?.color}
          />
        </PanelBody>
      )}

      <PanelBody
        className="bPlPanelBody"
        title={__("Container", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={ __( 'Set Background', 'section-collection' ) }
          value={about?.bg?.[device]}
          onChange={(value) => {
            setAttributes({
              about: {
                ...about,
                bg: {
                  ...about?.bg,
                  [device]: {
                    ...about?.bg?.[device],
                    ...value,
                  },
                },
              },
            });
          }}
        />

        <div style={{ marginTop: "20px" }}></div>

        <BoxControl
          label={__("Border Radius", "section-collection")}
          values={styles?.bg?.borderRadius}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "bg", "borderRadius"),
            })
          }
        />

        <div style={{ marginTop: "20px" }}></div>

        <PanelRow>
          <Label className="">{__("Margin", "section-collection")}</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={styles?.bg?.margin?.[device]}
          onChange={(values) => {
            setAttributes({
              styles: updateData(styles, values, "bg", "margin", device),
            });
          }}
        />
        <div style={{ marginTop: "20px" }}></div>

        <PanelRow>
          <Label className="">{__("Padding", "section-collection")}</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={styles?.bg?.padding?.[device]}
          onChange={(values) => {
            setAttributes({
              styles: updateData(styles, values, "bg", "padding", device),
            });
          }}
        />
      </PanelBody>
    </>
  );
};

export default Style;
