import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import { Background, ColorControl, ColorsControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Flip Box Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
          value={styles?.sectionBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "sectionBg") })
          }
        />
        <ColorControl
          label={__("Image Overlay", "section-collection")}
          value={styles?.overlay || "rgba(0, 0, 0, 0.35)"}
          onChange={(value) => setAttributes({ styles: updateData(styles, value, "overlay") })}
        />
        <ColorControl
          label={__("Back Side Text Color", "section-collection")}
          value={styles?.backText?.color || "#ffffff"}
          onChange={(value) => setAttributes({ styles: updateData(styles, value, "backText", "color") })}
        />
        <UnitControl
          label={__("Icon Size", "section-collection")}
          value={styles?.icon?.size}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "icon", "size") })
          }
        />
        <ColorControl
          label={__("Icon Color", "section-collection")}
          value={styles?.icon?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "icon", "color"),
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
        <Typography
          label={__("Description Typo", "section-collection")}
          value={styles?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Button Colors", "section-collection")}
          value={styles?.button?.colors?.normalColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "button",
                "colors",
                "normalColors"
              ),
            })
          }
        />
        <ColorsControl
          label={__("Button Hover Colors", "section-collection")}
          value={styles?.button?.colors?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "button",
                "colors",
                "hovColors"
              ),
            })
          }
        />
        <BorderControl
          className="mt10"
          label={__("Button Border", "section-collection")}
          value={styles?.button?.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "button",
                "border"
              ),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
