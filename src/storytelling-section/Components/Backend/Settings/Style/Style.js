import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, heading } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
        initialOpen={true}
      >
        {heading?.status && (
          <Background
            label={__("Section Up Backgorund", "section-collection")}
            value={styles?.section?.upperBg}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "section", "upperBg"),
              })
            }
          />
        )}

        <Background
          label={__("Section Down Backgorund", "section-collection")}
          value={styles?.section?.lowerBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "lowerBg"),
            })
          }
        />

        {heading?.status && (
          <>
            <ColorControl
              label={__("Section Title Color", "section-collection")}
              value={styles?.section?.header?.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "header",
                    "color",
                  ),
                })
              }
            />
            <Typography
              label={__("Section Title Typo", "section-collection")}
              value={styles?.section?.header?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "header",
                    "typo",
                  ),
                })
              }
            />
            <ColorControl
              label={__("Section Description Color", "section-collection")}
              value={styles?.section?.description?.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "description",
                    "color",
                  ),
                })
              }
            />
            <Typography
              label={__("Section Description Typo", "section-collection")}
              value={styles?.section?.description?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "description",
                    "typo",
                  ),
                })
              }
            />
          </>
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Story Styles", "section-collection")}
        initialOpen={false}
      >
        <ColorControl
          label={__("Chapter Meta Color", "section-collection")}
          value={styles?.story?.chapterMeta?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "story",
                "chapterMeta",
                "color",
              ),
            })
          }
        />
        <Typography
          label={__("Chapter Meta Typo", "section-collection")}
          value={styles?.story?.chapterMeta?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "chapterMeta", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.story?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "title", "color"),
            })
          }
        />
        <Typography
          label={__("Title Typo", "section-collection")}
          value={styles?.story?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Description Color", "section-collection")}
          value={styles?.story?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "story",
                "description",
                "color",
              ),
            })
          }
        />
        <Typography
          label={__("Description Typo", "section-collection")}
          value={styles?.story?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "description", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Quote Color", "section-collection")}
          value={styles?.story?.quote?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "quote", "color"),
            })
          }
        />
        <Typography
          label={__("Quote Typo", "section-collection")}
          value={styles?.story?.quote?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "quote", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Quote Left Border Color", "section-collection")}
          value={styles?.story?.quoteBorderColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "quoteBorderColor"),
            })
          }
        />
        <ColorControl
          label={__("Olverlay Color", "section-collection")}
          value={styles?.story?.overlay?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "overlay", "color"),
            })
          }
        />
        <Typography
          label={__("Olverlay Typo", "section-collection")}
          value={styles?.story?.overlay?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "story", "overlay", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
