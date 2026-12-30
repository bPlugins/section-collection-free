import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import {
  Background,
  ColorControl,
  ColorsControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, selectedTheme } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__( 'Section Background', 'section-collection' )}
          value={styles.sectionBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "sectionBg") })
          }
        />

        {selectedTheme === "theme1" && (
          <Background
            label={__( 'Container Background', 'section-collection' )}
            value={styles.bodyBg}
            onChange={(value) =>
              setAttributes({ styles: updateData(styles, value, "bodyBg") })
            }
          />
        )}

        <ColorControl
          label={__( 'Header Color', 'section-collection' )}
          value={styles.header.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "header", "color"),
            })
          }
        />
        <Typography
          label={__( 'Header Typo', 'section-collection' )}
          value={styles.header.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "header", "typo"),
            })
          }
        />

        {selectedTheme === "theme2" && (
          <>
            <ColorControl
              label={__( 'Description Color', 'section-collection' )}
              value={styles.description.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "description", "color"),
                })
              }
            />
            <Typography
              label={__( 'Description Typo', 'section-collection' )}
              value={styles.description.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "description", "typo"),
                })
              }
            />
          </>
        )}

        <ColorControl
          label={__( 'Timeline Title Color', 'section-collection' )}
          value={styles.timelines.title.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "timelines", "title", "color"),
            })
          }
        />
        <Typography
          label={__( 'Timeline Title Typo', 'section-collection' )}
          value={styles.timelines.title.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "timelines", "title", "typo"),
            })
          }
        />

        <ColorControl
          label={__( 'Timeline Description Color', 'section-collection' )}
          value={styles.timelines.description.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "timelines",
                "description",
                "color"
              ),
            })
          }
        />
        <Typography
          label={__( 'Timeline Description Typo', 'section-collection' )}
          value={styles.timelines.description.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "timelines",
                "description",
                "typo"
              ),
            })
          }
        />

        {selectedTheme === "theme1" && (
          <>
            <ColorsControl
              label={__( 'Card Colors', 'section-collection' )}
              value={styles.leftCard.colors}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "leftCard", "colors"),
                })
              }
            />

            <ColorControl
              label={__( 'Card Title Color', 'section-collection' )}
              value={styles.leftCard.text.title.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "leftCard",
                    "text",
                    "title",
                    "color"
                  ),
                })
              }
            />
            <Typography
              label={__( 'Card Title Typo', 'section-collection' )}
              value={styles.leftCard.text.title.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "leftCard",
                    "text",
                    "title",
                    "typo"
                  ),
                })
              }
            />

            <ColorControl
              label={__( 'Card Description Color', 'section-collection' )}
              value={styles.leftCard.text.description.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "leftCard",
                    "text",
                    "description",
                    "color"
                  ),
                })
              }
            />
            <Typography
              label={__( 'Card Description Typo', 'section-collection' )}
              value={styles.leftCard.text.description.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "leftCard",
                    "text",
                    "description",
                    "typo"
                  ),
                })
              }
            />

            <ColorsControl
              label={__( 'Button Colors', 'section-collection' )}
              value={styles.button}
              onChange={(value) =>
                setAttributes({ styles: updateData(styles, value, "button") })
              }
            />
          </>
        )}

        <ColorControl
          label={__( 'Indicator Color', 'section-collection' )}
          value={styles.timelines.indicator.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "timelines",
                "indicator",
                "color"
              ),
            })
          }
        />

        <ColorControl
          label={__( 'Indicator BG Color', 'section-collection' )}
          value={styles.timelines.indicator.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "timelines", "indicator", "bg"),
            })
          }
        />

        <ColorControl
          label={__( 'Border Color', 'section-collection' )}
          value={styles.timelines.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "timelines", "border"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
