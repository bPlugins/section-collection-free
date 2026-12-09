import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import {
  Background,
  ColorControl,
  ColorsControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Fancy Image Box Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
          value={styles?.sectionBg}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "sectionBg"),
            })
          }
        />
        <ColorsControl
          label={__("Tag Colors", "section-collection")}
          value={styles?.tag?.colors}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "tag", "colors"),
            })
          }
        />
        <Typography
          label={__("Tag Typography", "section-collection")}
          value={styles?.tag?.typo}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "tag", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.title?.color}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "title", "color"),
            })
          }
        />
        <Typography
          label={__("Title Typography", "section-collection")}
          value={styles?.title?.typo}
          onChange={(values) =>
            setAttributes({
              styles: updateData(styles, values, "title", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
