import React from "react";
import { RichText } from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";
import { cleanHtml } from '../../../../utils/security';

/**
 * TagBuilder Component
 *
 * A reusable component for rendering editable or static tags based on `isBackend`.
 *
 * Props:
 * - tag (string): HTML tag name (e.g., "h1", "h2", "p").
 * - placeholder (string): Placeholder text for backend editing.
 * - value (string): Current content.
 * - isBackend (boolean): Whether the block is rendered in the editor.
 * - onChange (function): Callback to handle value changes.
 * - className (string, optional): Additional class for styling.
 */
const TagBuilder = ({
  tag = "p",
  placeholder = __("Enter text...", "section-collection"),
  value = "",
  isBackend = false,
  onChange = () => {},
  className = "",
}) => {
  return isBackend ? (
    <RichText
      tagName={tag}
      className={className}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  ) : (
    value &&
      React.createElement(tag, {
        className,
        dangerouslySetInnerHTML: { __html: cleanHtml( value ) },
      })
  );
};

export default TagBuilder;
