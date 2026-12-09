import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Service Section styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
          value={styles?.sectionBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "sectionBg") })
          }
        />
        <Background
          label={__("Card Background", "section-collection")}
          value={styles?.cardBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "cardBg") })
          }
        />
        <ColorControl
          label={__("Icon Hover Color", "section-collection")}
          value={styles?.iconHovColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "iconHovColor"),
            })
          }
        />
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "color"),
            })
          }
        />
        <ColorControl
          label={__("Title Hover Color", "section-collection")}
          value={styles?.title?.hovColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "hovColor"),
            })
          }
        />
        <Typography
          label={__("Title Typo", "section-collection")}
          value={styles?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Description Color", "section-collection")}
          value={styles?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "color"),
            })
          }
        />
        <ColorControl
          label={__("Description Hover Color", "section-collection")}
          value={styles?.description?.hovColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "hovColor"),
            })
          }
        />
        <Typography
          label={__("Description Typo", "section-collection")}
          value={styles?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Button Color", "section-collection")}
          value={styles?.button?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "button", "color"),
            })
          }
        />
        <ColorControl
          label={__("Button Hover Bg Color", "section-collection")}
          value={styles?.button?.hovBgColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "button", "hovBgColor"),
            })
          }
        />

        <Typography
          label={__("Button Typo", "section-collection")}
          value={styles?.button?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "button", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
