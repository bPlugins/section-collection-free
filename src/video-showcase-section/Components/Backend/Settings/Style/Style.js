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
          label={ __( 'Section Background', 'section-collection' ) }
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
              label={ __( 'Section Title Color', 'section-collection' ) }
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
              label={ __( 'Section Title Typo', 'section-collection' ) }
              value={styles?.section?.title?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "section", "title", "typo"),
                })
              }
            />
            <ColorControl
              label={ __( 'Section Description Color', 'section-collection' ) }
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
              label={ __( 'Section Description Typo', 'section-collection' ) }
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
          label={ __( 'Play Button Colors', 'section-collection' ) }
          value={styles?.videoCont?.playBtn}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "playBtn"),
            })
          }
        />
        <ShadowControl
          label={ __( 'Shadow', 'section-collection' ) }
          value={styles?.videoCont?.shadow?.normal}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "shadow", "normal"),
            })
          }
        />
        <ShadowControl
          label={ __( 'Hover Shadow', 'section-collection' ) }
          value={styles?.videoCont?.shadow?.hover}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "videoCont", "shadow", "hover"),
            })
          }
        />
        <ColorControl
          label={ __( 'Modal Background Color', 'section-collection' ) }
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
