import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl, ColorsControl, ShadowControl, Typography } from "../../../../../../../bpl-tools/Components";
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
          label="Scetion Backgound"
          value={styles?.section?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "bg"),
            })
          }
        />
        {sectionHeader?.status && (
          <>
            <ColorControl
              label="Scetion Title Color"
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
              label="Scetion Title Typo"
              value={styles?.section?.title?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "section", "title", "typo"),
                })
              }
            />
            <ColorControl
              label="Scetion Description Color"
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
              label="Scetion Description Typo"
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
        title={__("Vidoe Container Styles", "section-collection")}
        initialOpen={false}
      >
        <ColorsControl
          label="Play Button Colors"
          value={styles?.videoCont?.playBtn}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "playBtn"),
            })
          }
        />
        <ShadowControl
          label="Shadow"
          value={styles?.videoCont?.shadow?.normal}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "shadow", "normal"),
            })
          }
        />
        <ShadowControl
          label="Hover Shadow"
          value={styles?.videoCont?.shadow?.hover}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "shadow", "hover"),
            })
          }
        />
        <ColorControl
          label="Modal Backgound Color"
          value={styles?.videoCont?.modalBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "modalBg"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
