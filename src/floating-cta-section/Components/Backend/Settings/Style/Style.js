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
          value={styles?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "bg"),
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
          label={__("Badge Colors", "section-collection")}
          value={styles?.discountText}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "discountText"),
            })
          }
        />
        <ColorsControl
          label={__("Claim Button Colors", "section-collection")}
          value={styles?.claimBtn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "claimBtn", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Claim Button Colors", "section-collection")}
          value={styles?.claimBtn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "claimBtn", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Claim Hover Button Colors", "section-collection")}
          value={styles?.claimBtn?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "claimBtn", "hovColors"),
            })
          }
        />
        <ColorsControl
          label={__("Close Button Colors", "section-collection")}
          value={styles?.closeBtn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "closeBtn", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Close Hover Button Colors", "section-collection")}
          value={styles?.closeBtn?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "closeBtn", "hovColors"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
