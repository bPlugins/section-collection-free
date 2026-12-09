import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl, ColorsControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
          value={styles?.sectionBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "sectionBg"),
            })
          }
        />

        <Background
          label={__("Card Background", "section-collection")}
          value={styles?.cardBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cardBg"),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Header", "section-collection")}
        initialOpen={false}
      >
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.sectionHeader?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "sectionHeader",
                "title",
                "color",
              ),
            })
          }
        />
        <Typography
          label={__("Title Typo", "section-collection")}
          value={styles?.sectionHeader?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "sectionHeader",
                "title",
                "typo",
              ),
            })
          }
        />
        <ColorControl
          label={__("Description Color", "section-collection")}
          value={styles?.sectionHeader?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "sectionHeader",
                "description",
                "color",
              ),
            })
          }
        />
        <Typography
          label={__("Description Typo", "section-collection")}
          value={styles?.sectionHeader?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "sectionHeader",
                "description",
                "typo",
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Tab Buttons", "section-collection")}
        initialOpen={false}
      >
        <ColorsControl
          label={__("Colors", "section-collection")}
          value={styles?.tabs?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "tabs", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Hover Colors", "section-collection")}
          value={styles?.tabs?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "tabs", "hovColors"),
            })
          }
        />
        <ColorsControl
          label={__("Button Active Colors", "section-collection")}
          value={styles?.tabs?.activeColors?.otherTabColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "tabs",
                "activeColors",
                "otherTabColors",
              ),
            })
          }
        />
        <ColorsControl
          label={__(" 'All' Button Active Colors", "section-collection")}
          value={styles?.tabs?.activeColors?.allTabColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "tabs",
                "activeColors",
                "allTabColors",
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Timeline Items", "section-collection")}
        initialOpen={false}
      >
        <ColorControl
          label={__(" Theme Color (Even)", "section-collection")}
          value={styles?.theme?.even}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "theme", "even"),
            })
          }
        />

        <ColorControl
          label={__(" Theme Color (Odd)", "section-collection")}
          value={styles?.theme?.odd}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "theme", "odd"),
            })
          }
        />
        <ColorControl
          label={__(" Year Colors", "section-collection")}
          value={styles?.cards?.year?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "year", "color"),
            })
          }
        />
        <Typography
          label={__(" Year Typo", "section-collection")}
          value={styles?.cards?.year?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "year", "typo"),
            })
          }
        />

        <ColorsControl
          label={__(" Tag Colors", "section-collection")}
          value={styles?.cards?.tag?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "tag", "colors"),
            })
          }
        />
        <Typography
          label={__(" Tag Typo", "section-collection")}
          value={styles?.cards?.tag?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "tag", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.cards?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "title", "color"),
            })
          }
        />
        <Typography
          label={__(" Title Typo", "section-collection")}
          value={styles?.cards?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "title", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Description Color", "section-collection")}
          value={styles?.cards?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "cards",
                "description",
                "color",
              ),
            })
          }
        />
        <Typography
          label={__(" Description Typo", "section-collection")}
          value={styles?.cards?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cards", "description", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
