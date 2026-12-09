import { __ } from "@wordpress/i18n";
import metadata from "./block.json";
import { renderSave } from "./save";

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
    renderSave(attributes, __("Money Back", "section-collection")),
};

export default [v1];
