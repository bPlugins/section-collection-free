import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  __experimentalUnitControl as UnitControl,
  __experimentalBoxControl as Boxcontrol,
} from "@wordpress/components";
import {
  Background,
  BoxControl,
  ColorControl,
  ColorsControl,
  Device,
  IconLibrary,
  Label,
  ShadowControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes, device }) => {
  const { styles, options, faqs } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section", "section-collection")}
        initialOpen={false}
      >
        <Background
          className="mt15"
          isImage={false}
          value={styles?.section?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "bg"),
            })
          }
        />
        <PanelRow>
          <Label>{__("Padding", "section-collection")}</Label> <Device />
        </PanelRow>

        <BoxControl
          values={styles?.section?.padding[device]}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "padding", device),
            })
          }
        />
        <PanelRow>
          <Label>{__("Margin", "section-collection")}</Label> <Device />
        </PanelRow>

        <BoxControl
          values={styles?.section?.margin[device]}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "margin", device),
            })
          }
        />
        <div className="border-radius">
          <Boxcontrol
            label={__("Radius", "section-collection")}
            values={styles?.section?.radius}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "section", "radius"),
              })
            }
          />
        </div>
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Wrapper", "section-collection")}
        initialOpen={false}
      >
        <PanelRow>
          <Label>{__("Width", "section-collection")}</Label> <Device />
        </PanelRow>

        <UnitControl
          value={styles?.width[device]}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "width", device),
            })
          }
        />

       { options?.selectedTheme ==="theme1"?"": <Background
          className="mt15"
          isImage={false}
          value={styles?.bg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "bg") })
          }
        />}

        <PanelRow>
          <Label>{__("Padding", "section-collection")}</Label> <Device />
        </PanelRow>

        <BoxControl
          values={styles?.padding[device]}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "padding", device),
            })
          }
        />

        <PanelRow>
          <Label>{__("Margin", "section-collection")}</Label> <Device />
        </PanelRow>

        <BoxControl
          values={styles?.margin[device]}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "margin", device),
            })
          }
        />

       {options?.selectedTheme ==="theme1"?"": <div className="border-radius">
          <Boxcontrol
            label={__("Radius", "section-collection")}
            values={styles?.radius}
            onChange={(value) =>
              setAttributes({ styles: updateData(styles, value, "radius") })
            }
          />
        </div>}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Title", "section-collection")}
        initialOpen={false}
      >
        <Typography
          value={styles?.title?.typho}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "typho"),
            })
          }
        />
        <ColorControl
          value={styles?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "color"),
            })
          }
        />

        {options?.selectedTheme === "theme2" && (
          <Background
            label={__("High Light Color", "section-collection")}
            isImage={false}
            value={styles?.title?.highlightColor}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "title", "highlightColor"),
              })
            }
          />
        )}
      </PanelBody>

      {options?.selectedTheme === "theme1" ? (
        <PanelBody
          className="bPlPanelBody"
          title={__("Card", "section-collection")}
          initialOpen={false}
        >
          <ColorControl
            label={ __( 'Background-Color', 'section-collection' ) }
            value={styles?.card?.bg}
            onChange={(value) => {
              setAttributes({
                styles: updateData(styles, value, "card", "bg"),
              });
            }}
          />
          <BoxControl
            label={ __( 'Padding', 'section-collection' ) }
            values={styles?.card?.padding}
            onChange={(value) => {
              setAttributes({
                styles: updateData(styles, value, "card", "padding"),
              });
            }}
          />
          <div className="border-radius">
            <Boxcontrol
              s
              values={styles?.card?.radius}
              label={ __( 'Radius', 'section-collection' ) }
              onChange={(value) => {
                setAttributes({
                  styles: updateData(styles, value, "card", "radius"),
                });
              }}
            />
          </div>
          <ShadowControl
            value={styles?.card?.shadow}
            onChange={(value) => {
              setAttributes({
                styles: updateData(styles, value, "card", "shadow"),
              });
            }}
          />

          <Typography
            label={__( 'Title-Typography', 'section-collection' )}
            value={styles?.card?.title?.typo}
            onChange={(value) => {
              setAttributes({
                styles: updateData(styles, value, "card", "title", "typo"),
              });
            }}
          />

          <ColorControl
            value={styles?.card?.title?.color}
            label={__( 'Title-Color', 'section-collection' )}
            onChange={(value) => {
              setAttributes({
                styles: updateData(styles, value, "card", "title", "color"),
              });
            }}
          />
        </PanelBody>
      ) : (
        <PanelBody
          className="bPlPanelBody"
          title={__("Description", "section-collection")}
          initialOpen={false}
        >
          <Typography
            value={styles?.description?.typho}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "description", "typho"),
              })
            }
          />

          <ColorControl
            value={styles?.description?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "description", "color"),
              })
            }
          />
        </PanelBody>
      )}

      {options?.isShowButton && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Button", "section-collection")}
          initialOpen={false}
        >
          <Typography
            value={styles?.button?.typho}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "button", "typho"),
              })
            }
          />

          <ColorsControl
            value={styles?.button?.colors}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "button", "colors"),
              })
            }
          />

          <BoxControl
            style={{ marginTop: "15px" }}
            label={__("Padding", "section-collection")}
            values={styles?.button?.padding}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "button", "padding"),
              })
            }
          />

          <BoxControl
            style={{ marginTop: "15px" }}
            label={__("Radius", "section-collection")}
            values={styles?.button?.radius}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "button", "radius"),
              })
            }
          />

          <IconLibrary
            value={faqs?.buttonIcon}
            onChange={(value) =>
              setAttributes({ faqs: updateData(faqs, value, "buttonIcon") })
            }
          />
        </PanelBody>
      )}

      <PanelBody
        className="bPlPanelBody"
        title={__("Question", "section-collection")}
        initialOpen={false}
      >
        <Typography
          value={styles?.question?.typho}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "question", "typho"),
            })
          }
        />

        <ColorsControl
          value={styles?.question?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "question", "colors"),
            })
          }
        />

        <BoxControl
          label={__("Padding", "section-collection")}
          values={styles?.question?.padding}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "question", "padding"),
            })
          }
        />

        <Label>
          {" "}
          { __( 'Gap:', 'section-collection' ) }{" "}
          <UnitControl
            value={styles?.question?.gap}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "question", "gap"),
              })
            }
          />
        </Label>

        <IconLibrary
          style={{ marginTop: "15px" }}
          label={__("Icon", "section-collection")}
          value={options?.icon}
          onChange={(value) =>
            setAttributes({ options: updateData(options, value, "icon") })
          }
        />

        {options?.selectedTheme === "theme2" ? (
          ""
        ) : (
          <ColorsControl
            label={__("Active Colors", "section-collection")}
            value={styles?.question?.active}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "question", "active"),
              })
            }
          />
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Answer", "section-collection")}
        initialOpen={false}
      >
        <Typography
          value={styles?.answer?.typho}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "answer", "typho") })
          }
        />

        <ColorsControl
          value={styles?.answer?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "answer", "colors"),
            })
          }
        />

        <BoxControl
          style={{ marginTop: "15px" }}
          label={__("Padding", "section-collection")}
          values={styles?.answer?.padding}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "answer", "padding"),
            })
          }
        />
        <BoxControl
          style={{ marginTop: "15px" }}
          label={__("Radius", "section-collection")}
          values={styles?.answer?.radius}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "answer", "radius"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
