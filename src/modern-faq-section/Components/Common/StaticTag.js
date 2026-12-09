import React from "react";
import { sanitizeHTML } from "../../../../../bpl-tools/utils/common";

// Front-end text: prints the saved (sanitised) text. The editor uses TagBuilder (RichText) instead — 2.0.15:
// the front end used to import RichText too, which loaded the whole block editor for visitors.
const StaticTag = ({ tag = "p", tagName, value = "", className = "" }) =>
  value
    ? React.createElement(tag || tagName || "p", {
        className,
        dangerouslySetInnerHTML: { __html: sanitizeHTML(value) },
      })
    : null;

export default StaticTag;
