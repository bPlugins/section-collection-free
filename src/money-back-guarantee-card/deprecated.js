import { __ } from "@wordpress/i18n";
import metadata from "./block.json";
import { renderSave } from "./save";

/**
 * v2 — up to 2.1.2 the seal icon was an inline <svg>. WordPress removes inline SVG when a
 * user without unfiltered_html saves, so 2.1.3 draws the icon with CSS instead. This entry
 * keeps posts saved with the SVG valid.
 */
const v2 = {
  attributes: metadata.attributes,
  supports: metadata.supports,
  save: ({ attributes }) =>
    renderSave(attributes, __("MONEY BACK", "section-collection"), true),
};

/**
 * v1 — the seal label was saved as "Money Back" and uppercased only through
 * CSS text-transform. That transform was removed (Text Transform defaults to
 * none), so the current save writes the label in capitals instead; this entry
 * keeps posts saved with the old markup valid.
 */
const v1 = {
  attributes: metadata.attributes,
  supports: metadata.supports,
  save: ({ attributes }) =>
    renderSave(attributes, __("Money Back", "section-collection"), true),
};

export default [v2, v1];
