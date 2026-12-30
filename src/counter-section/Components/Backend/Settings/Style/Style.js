import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import { Background, ColorControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const {styles} = attributes || {}


  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Counter Section Styles", "section-collection")}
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
        <BorderControl
          label={__("Card Border", "section-collection")}
          value={styles?.cardBorder}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "cardBorder") })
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
        <BorderControl
          label={__("Icon Border", "section-collection")}
          value={styles?.icon?.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "icon", "border"),
            })
          }
        />
        <ColorControl
          label={__("Count Color", "section-collection")}
          value={styles?.count?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "count", "color"),
            })
          }
        />
        <Typography
          label={__("Count Typo", "section-collection")}
          value={styles?.count?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "count", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Label Color", "section-collection")}
          value={styles?.label?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "label", "color"),
            })
          }
        />
        <Typography
          label={__("label Typo", "section-collection")}
          value={styles?.label?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "label", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
