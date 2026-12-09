import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import {
  Background,
  ColorControl,
  ColorsControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, sectionHeading } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Backgorund", "section-collection")}
          value={styles?.section?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "bg"),
            })
          }
        />

        {sectionHeading?.status && (
          <>
            <ColorControl
              label={__("Section Title Color", "section-collection")}
              value={styles?.section?.title?.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "title",
                    "color",
                  ),
                })
              }
            />
            <Typography
              label={__("Section Title Typo", "section-collection")}
              value={styles?.section?.title?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "section", "title", "typo"),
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
        <ColorsControl
          label={__("Category Button Colors", "section-collection")}
          value={styles?.section?.catBtn?.norColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "catBtn",
                "norColors",
              ),
            })
          }
        />
        <ColorsControl
          label={__("Category Button Hover Colors", "section-collection")}
          value={styles?.section?.catBtn?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "catBtn",
                "hovColors",
              ),
            })
          }
        />
        <ColorsControl
          label={__("Category Button Active Colors", "section-collection")}
          value={styles?.section?.catBtn?.actColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "catBtn",
                "actColors",
              ),
            })
          }
        />
        <Typography
          label={__("Category Button Typo", "section-collection")}
          value={styles?.section?.catBtn?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "catBtn", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Search Fild Colors", "section-collection")}
          value={styles?.section?.searchFild?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "searchFild",
                "colors",
              ),
            })
          }
        />
        <ColorControl
          label={__("Search Fild Placeholder Color", "section-collection")}
          value={styles?.section?.searchFild?.placeholderColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "searchFild",
                "placeholderColor",
              ),
            })
          }
        />
        <Typography
          label={__("Search Fild Typo", "section-collection")}
          value={styles?.section?.searchFild?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "section",
                "searchFild",
                "typo",
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Resource Cards Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={__("Cards Backgorund", "section-collection")}
          value={styles?.card?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "bg"),
            })
          }
        />
        {/* <ColorControl
          label={__("Cards Category Color", "section-collection")}
          value={styles?.card?.category?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "category", "color"),
            })
          }
        />
        <Typography
          label={__("Cards Category Typo", "section-collection")}
          value={styles?.card?.category?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "category", "typo"),
            })
          }
        /> */}
        <ColorControl
          label={__("Cards Title Color", "section-collection")}
          value={styles?.card?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "title", "color"),
            })
          }
        />
        <Typography
          label={__("Cards Title Typo", "section-collection")}
          value={styles?.card?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Cards Description Color", "section-collection")}
          value={styles?.card?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "description", "color"),
            })
          }
        />
        <Typography
          label={__("Cards Description Typo", "section-collection")}
          value={styles?.card?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "description", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Cards Meta Color", "section-collection")}
          value={styles?.card?.meta?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "meta", "color"),
            })
          }
        />
        <Typography
          label={__("Cards Meta Typo", "section-collection")}
          value={styles?.card?.meta?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "meta", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Button Colors", "section-collection")}
          value={styles?.card?.btn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "btn", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Button Hover Colors", "section-collection")}
          value={styles?.card?.btn?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "btn", "hovColors"),
            })
          }
        />
        <Typography
          label={__("Button Typo", "section-collection")}
          value={styles?.card?.btn?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "btn", "typo"),
            })
          }
        />
        <ColorControl
          label={__("SVG Color", "section-collection")}
          value={styles?.card?.svg?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "svg", "color"),
            })
          }
        />
        <ColorsControl
          label={__("Tag Colors", "section-collection")}
          value={styles?.card?.tag}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "tag"),
            })
          }
        />

      </PanelBody>
    </>
  );
};

export default Style;
