import { __ } from "@wordpress/i18n";

export const tabs = [
  { name: "general", title: __("General", "bplugins") },
  { name: "style", title: __("Style", "bplugins") },
];
export const allTabs = [
  ...tabs,
  { name: "advanced", title: __("Advanced", "bplugins") },
];

export const alignments = [
  { label: "Left", value: "left", icon: "align-left" },
  { label: "Center", value: "center", icon: "align-center" },
  { label: "Right", value: "right", icon: "align-right" },
];
