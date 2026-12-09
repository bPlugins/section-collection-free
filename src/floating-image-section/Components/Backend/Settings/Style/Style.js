import { __ } from "@wordpress/i18n";
import { PanelBody, RangeControl } from "@wordpress/components";
import { ColorControl } from "../../../../../../../bpl-tools/Components";

// 2.0.15: the Style tab was empty — new Background Color, Image Overlay and Motion Strength settings.
const Style = ({ attributes, setAttributes }) => {
  const { overlay, bgColor, motion } = attributes;

  return (
    <PanelBody className="bPlPanelBody" title={__("Section", "section-collection")} initialOpen={true}>
      <ColorControl
        label={__("Background Color", "section-collection")}
        value={bgColor}
        onChange={(v) => setAttributes({ bgColor: v })}
      />
      <ColorControl
        label={__("Image Overlay", "section-collection")}
        value={overlay}
        onChange={(v) => setAttributes({ overlay: v })}
      />
      <RangeControl
        className="mt10"
        label={__("Motion Strength", "section-collection")}
        help={__("How far the image and text move with the mouse. 0 turns the effect off.", "section-collection")}
        value={motion ?? 20}
        min={0}
        max={60}
        onChange={(v) => setAttributes({ motion: v })}
      />
    </PanelBody>
  );
};

export default Style;
