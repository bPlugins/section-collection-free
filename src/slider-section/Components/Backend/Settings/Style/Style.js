import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  __experimentalBoxControl as BoxControl,
} from "@wordpress/components";
import { ColorControl, ColorsControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, borderRedius } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Slider Style", "section-collection")}
        initialOpen={true}
      >
        <BoxControl
          label={__("Border Radius", "section-collection")}
          values={borderRedius}
          onChange={(val) => setAttributes({ borderRedius: val })}
        />
        <ColorControl
          label={__("Image Overlay", "section-collection")}
          value={styles?.overlay || "rgba(0,0,0,0)"}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "overlay") })
          }
        />
        <ColorControl
          label={__("Arrows and Dots Color", "section-collection")}
          value={styles?.navColor || "#007aff"}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "navColor") })
          }
        />
        <ColorControl
          label={__("Header Color", "section-collection")}
          value={styles?.heading?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "heading", "color"),
            })
          }
        />
        <Typography
          label={__("Header Typo", "section-collection")}
          value={styles?.heading?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "heading", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Description Color", "section-collection")}
          value={styles?.content?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "content", "color"),
            })
          }
        />
        <Typography
          label={__("Description Typo", "section-collection")}
          value={styles?.content?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "content", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Button Colors", "section-collection")}
          value={styles?.button?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "button", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Button Hover Colors", "section-collection")}
          value={styles?.button?.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "button", "hovColors"),
            })
          }
        />
      </PanelBody>
      {/* <PanelBody
        className="bPlPanelBody"
        title={sprintf(__("Style Of Slider No %d", "section-collection"), slectedSlider + 1)}
        initialOpen={false}
      >
        <PanelBody
          className="bPlPanelBody"
          title={__("Title", "section-collection")}
          initialOpen={false}
        >
          <ColorPicker
            color={"#f00"}
            values={sliders[slectedSlider].headerColor}
            onChange={handleHeaderColor}
          />

          <UnitControl
            label={__("Font Size", "section-collection")}
            onChange={(value) => {
              const newSliders = [...sliders];
              newSliders[slectedSlider].headerFontSize = value;
              setAttributes({ sliders: newSliders });
            }}
            value={sliders[slectedSlider].headerFontSize}
          />
        </PanelBody>
        <PanelBody
          className="bPlPanelBody"
          title={__("Content", "section-collection")}
          initialOpen={false}
        >
          <ColorPicker
            color={"#f00"}
            values={sliders[slectedSlider].contentColor}
            onChange={handleContentColor}
          />
          <UnitControl
            label={__("Font Size", "section-collection")}
            onChange={(value) => {
              const newSliders = [...sliders];
              newSliders[slectedSlider].contentFontSize = value;
              setAttributes({ sliders: newSliders });
            }}
            value={sliders[slectedSlider].contentFontSize}
          />
        </PanelBody>
      </PanelBody> */}
    </>
  );
};

export default Style;
