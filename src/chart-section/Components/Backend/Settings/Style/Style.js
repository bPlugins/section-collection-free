import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Chart Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Backgorund", "section-collection")}
          value={styles?.sectionBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "sectionBg"),
            })
          }
        />
        <Background
          label={__("Chart Backgorund", "section-collection")}
          value={styles?.chart?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "chart", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Gird Color", "section-collection")}
          value={styles?.chart?.gridColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "chart", "gridColor"),
            })
          }
        />
        <ColorControl
          label={__("Label Color", "section-collection")}
          value={styles?.chart?.labelColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "chart", "labelColor"),
            })
          }
        />
        <ColorControl
          label={__("Value Color", "section-collection")}
          value={styles?.chart?.valueColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "chart", "valueColor"),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Data Panel Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={__("Panel Backgorund", "section-collection")}
          value={styles?.dataPanel?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "dataPanel", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Header Color", "section-collection")}
          value={styles?.dataPanel?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "dataPanel", "headerColor"),
            })
          }
        />
        <ColorControl
          label={__("Label Color", "section-collection")}
          value={styles?.dataPanel?.labelColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "dataPanel", "labelColor"),
            })
          }
        />
        <ColorControl
          label={__("Value color", "section-collection")}
          value={styles?.dataPanel?.valueColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "dataPanel", "valueColor"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
