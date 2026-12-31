import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import { Background, ColorControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, sectionHeader } = attributes;



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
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
          isImage={false}
          value={styles?.cardBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "cardBg") })
          }
        />
        <BorderControl
          label={__("Card Normal Border", "section-collection")}
          value={styles?.cardBorder?.normal}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cardBorder", "normal"),
            })
          }
        />
        <BorderControl
          className="mt10"
          label={__("Card Hover Border", "section-collection")}
          value={styles?.cardBorder?.hover}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "cardBorder", "hover"),
            })
          }
        />
        {sectionHeader?.isHide !== true && (
          <>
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
          </>
        )}
      </PanelBody>
    </>
  );
};

export default Style;
