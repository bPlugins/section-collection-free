import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  TextControl,
  TextareaControl,
  SelectControl,
  ToggleControl,
  RangeControl,
  __experimentalUnitControl as UnitControl,
  Flex,
} from "@wordpress/components";

import {
  ItemsPanel,
  IconLibrary,
  Device,
  Label,
  ColorControl,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";
import {
  titleTagOptions,
  viewModeOptions,
  sortOrderOptions,
  pastEventsOptions,
  locationTypeOptions,
  alignmentOptions,
  targetOptions,
  iconPositionOptions,
  newEvent,
} from "../../../../utils/options";

// ====== Per-event settings panel (sortable design wraps it in its own PanelBody) ======
const EventSettings = ({ attributes, setAttributes, arrKey, index }) => {
  const items = attributes?.[arrKey] || [];
  const item = items[index] || {};

  const update = (key, val) => {
    const newItems = items.map((it, i) =>
      i === index ? { ...it, [key]: val } : it,
    );
    setAttributes({ [arrKey]: newItems });
  };

  return (
    <>
      <TextControl
        className="mt10"
        label={__("Event Title", "section-collection")}
        value={item.title || ""}
        onChange={(v) => update("title", v)}
      />

      <TextControl
        className="mt10"
        label={__("Date & Time", "section-collection")}
        type="datetime-local"
        value={item.datetime || ""}
        onChange={(v) => update("datetime", v)}
        help={__(
          'Used for auto-sorting and "Past Events" detection.',
          "section-collection",
        )}
      />

      <TextControl
        className="mt10"
        label={__("End Time (optional)", "section-collection")}
        value={item.endTime || ""}
        onChange={(v) => update("endTime", v)}
        help={__(
          'e.g. "5:00 PM" — shown as "1:00 PM – 5:00 PM".',
          "section-collection",
        )}
      />

      <hr style={{ margin: "12px 0" }} />

      <ToggleControl
        className="mt10"
        label={__("Show Category Badge", "section-collection")}
        checked={!!item.showCategory}
        onChange={(v) => update("showCategory", v)}
      />
      {item.showCategory && (
        <TextControl
          className="mt10"
          label={__("Category", "section-collection")}
          value={item.category || ""}
          onChange={(v) => update("category", v)}
        />
      )}

      <ToggleControl
        className="mt10"
        label={__("Mark as Featured", "section-collection")}
        checked={!!item.featured}
        onChange={(v) => update("featured", v)}
        help={__(
          'Adds a colored accent bar at the top of the card and a "Featured" badge.',
          "section-collection",
        )}
      />

      <hr style={{ margin: "12px 0" }} />

      <SelectControl
        className="mt10"
        label={__("Location Type", "section-collection")}
        value={item.locationType || "physical"}
        options={locationTypeOptions}
        onChange={(v) => update("locationType", v)}
      />
      <TextControl
        className="mt10"
        label={
          item.locationType === "virtual"
            ? __("Virtual Link or Platform", "section-collection")
            : __("Physical Address", "section-collection")
        }
        value={item.location || ""}
        onChange={(v) => update("location", v)}
        help={
          item.locationType === "virtual"
            ? __(
                "A full https:// URL becomes a clickable link.",
                "section-collection",
              )
            : ""
        }
      />

      <TextareaControl
        className="mt10"
        label={__("Short Description", "section-collection")}
        value={item.description || ""}
        onChange={(v) => update("description", v)}
        rows={3}
      />

      <hr style={{ margin: "12px 0" }} />

      <TextControl
        className="mt10"
        label={__("Button Text", "section-collection")}
        value={item.buttonText || ""}
        onChange={(v) => update("buttonText", v)}
        help={__(
          "Leave empty to hide button for this event.",
          "section-collection",
        )}
      />
      <TextControl
        className="mt10"
        label={__("Button Link", "section-collection")}
        type="url"
        value={item.buttonLink || ""}
        onChange={(v) => update("buttonLink", v)}
      />
      <SelectControl
        className="mt10"
        label={__("Link Target", "section-collection")}
        value={item.buttonTarget || "_self"}
        options={targetOptions}
        onChange={(v) => update("buttonTarget", v)}
      />

      <hr style={{ margin: "12px 0" }} />

      <ColorControl
        className="mt10"
        label={__("Accent Color", "section-collection")}
        value={item.accentColor || "#4f46e5"}
        onChange={(v) => update("accentColor", v)}
      />
    </>
  );
};

const General = ({
  attributes,
  setAttributes,
  clientId,
  device,
  activeEvent,
  setActiveEvent,
}) => {
  const {
    header,
    layout,
    viewMode,
    sortOrder,
    pastEventsMode,
    archiveLabel,
    archiveOpen,
    eventBox,
    button,
  } = attributes;

  const update = (key, val, ...path) => {
    setAttributes({
      [key]: updateData(attributes[key], val, ...path),
    });
  };

  return (
    <>
      {/* ===== Display Settings ===== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Display", "section-collection")}
        initialOpen={true}
      >
        <SelectControl
          className=""
          label={__("View Mode", "section-collection")}
          value={viewMode || "cards"}
          options={viewModeOptions}
          onChange={(v) => setAttributes({ viewMode: v })}
        />
        <SelectControl
          className="mt10"
          label={__("Sort Order", "section-collection")}
          value={sortOrder || "asc"}
          options={sortOrderOptions}
          onChange={(v) => setAttributes({ sortOrder: v })}
        />
        <SelectControl
          className="mt10"
          label={__("Past Events Handling", "section-collection")}
          value={pastEventsMode || "archive"}
          options={pastEventsOptions}
          onChange={(v) => setAttributes({ pastEventsMode: v })}
        />
        {pastEventsMode === "archive" && (
          <>
            <TextControl
              className="mt10"
              label={__("Archive Section Label", "section-collection")}
              value={archiveLabel || ""}
              onChange={(v) => setAttributes({ archiveLabel: v })}
            />
            <ToggleControl
              className="mt10"
              label={__("Archive Expanded by Default", "section-collection")}
              checked={!!archiveOpen}
              onChange={(v) => setAttributes({ archiveOpen: v })}
            />
          </>
        )}
      </PanelBody>

      {/* ===== Layout (Cards Grid) ===== */}
      {viewMode === "cards" && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Grid Layout", "section-collection")}
          initialOpen={false}
        >
          <Flex className="mt10 mb5">
            <Label className="mt0">{__("Columns", "section-collection")}</Label>
            <Device />
          </Flex>
          <RangeControl
            className="mt10"
            value={layout?.columns?.[device] || 1}
            onChange={(v) => update("layout", v, "columns", device)}
            min={1}
            max={6}
          />

          <Flex className="mt10 mb5">
            <Label className="mt0">{__("gap", "section-collection")}</Label>
            <Device />
          </Flex>
          <UnitControl
            className="mt10"
            value={layout?.gap?.[device] || ""}
            onChange={(v) => update("layout", v, "gap", device)}
          />
        </PanelBody>
      )}

      {/* ===== Events Repeater ===== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Events", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          attributes={attributes}
          setAttributes={setAttributes}
          clientId={clientId}
          arrKey="events"
          newItem={newEvent}
          ItemSettings={EventSettings}
          itemLabel={__("Event", "section-collection")}
          activeIndex={activeEvent}
          setActiveIndex={setActiveEvent}
          design="sortable"
        />
      </PanelBody>

      {/* ===== Header ===== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Header", "section-collection")}
        initialOpen={false}
      >
        <ToggleControl
          className="mt10"
          label={__("Show Header", "section-collection")}
          checked={!!header?.show}
          onChange={(v) => update("header", v, "show")}
        />

        {header?.show && (
          <>
            <ToggleControl
              className="mt10"
              label={__("Show Badge", "section-collection")}
              checked={!!header?.showBadge}
              onChange={(v) => update("header", v, "showBadge")}
            />
            {header?.showBadge && (
              <TextControl
                className="mt10"
                label={__("Badge Text", "section-collection")}
                value={header?.badge || ""}
                onChange={(v) => update("header", v, "badge")}
              />
            )}

            <TextControl
              className="mt10"
              label={__("Title", "section-collection")}
              value={header?.title || ""}
              onChange={(v) => update("header", v, "title")}
            />
            <SelectControl
              className="mt10"
              label={__("Title HTML Tag", "section-collection")}
              value={header?.titleTag || "h2"}
              options={titleTagOptions}
              onChange={(v) => update("header", v, "titleTag")}
            />
            <TextareaControl
              className="mt10"
              label={__("Description", "section-collection")}
              value={header?.description || ""}
              onChange={(v) => update("header", v, "description")}
              rows={3}
            />
            <SelectControl
              className="mt10"
              label={__("Alignment", "section-collection")}
              value={header?.alignment || "center"}
              options={alignmentOptions}
              onChange={(v) => update("header", v, "alignment")}
            />
          </>
        )}
      </PanelBody>

      {/* ===== Shared Button ===== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Event Button (Shared)", "section-collection")}
        initialOpen={false}
      >
        <ToggleControl
          className="mt10"
          label={__("Show Button on Events", "section-collection")}
          checked={!!button?.show}
          onChange={(v) => update("button", v, "show")}
          help={__(
            "Button text/link is per-event. This toggles the button itself on or off.",
            "section-collection",
          )}
        />

        {button?.show && (
          <>
            <div className="mt10">
              <IconLibrary
                label={__("Button Icon", "section-collection")}
                value={button?.icon || ""}
                onChange={(v) => update("button", v, "icon")}
              />
            </div>
            <SelectControl
              className="mt10"
              label={__("Icon Position", "section-collection")}
              value={button?.iconPosition || "after"}
              options={iconPositionOptions}
              onChange={(v) => update("button", v, "iconPosition")}
            />
            <TextControl
              className="mt10"
              label={__("Icon Gap", "section-collection")}
              value={button?.iconGap || "8px"}
              onChange={(v) => update("button", v, "iconGap")}
            />
          </>
        )}
      </PanelBody>

      {/* ===== Featured Badge Text ===== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Featured Badge", "section-collection")}
        initialOpen={false}
      >
        <TextControl
          className="mt10"
          label={__("Badge Text", "section-collection")}
          value={eventBox?.featuredBadgeText || ""}
          onChange={(v) => update("eventBox", v, "featuredBadgeText")}
        />
      </PanelBody>
    </>
  );
};

export default General;
