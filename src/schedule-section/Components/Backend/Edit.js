import { safeTag } from '../../../utils/security';
import { __ } from "@wordpress/i18n";
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import { useState } from "react";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import EventCard from "../Common/EventCard";
import {
  updateData,
  sortEventsByDate,
  splitEvents,
} from "../../utils/functions";

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const {
    header,
    events,
    viewMode,
    sortOrder,
    pastEventsMode,
    archiveLabel,
    eventBox,
    button,
  } = attributes;

  const [activeEvent, setActiveEvent] = useState(0);

  const blockProps = useBlockProps({
    id: `block-${clientId}`,
  });

  const update = (key, val, ...path) => {
    setAttributes({
      [key]: updateData(attributes[key], val, ...path),
    });
  };

  const TitleTag = safeTag( header?.titleTag, 'h2' );

  // Same filtering/sorting as frontend so the editor preview matches
  let upcoming = events || [];
  let past = [];

  if (pastEventsMode === "hide" || pastEventsMode === "archive") {
    const split = splitEvents(events);
    upcoming = split.upcoming;
    past = split.past;
  }
  upcoming = sortEventsByDate(upcoming, sortOrder);
  past = sortEventsByDate(past, "desc");

  // Find the original index of an event (so the editor outline matches the sortable index)
  const indexOf = (event) => (events || []).indexOf(event);

  return (
    <>
      <Settings
        attributes={attributes}
        setAttributes={setAttributes}
        clientId={clientId}
        device={device || "desktop"}
        activeEvent={activeEvent}
        setActiveEvent={setActiveEvent}
      />

      <div {...blockProps}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <div className="bpscSsSection" data-view={viewMode || "cards"}>
          <div className="bpscSsWrapper">
            {header?.show && (
              <div
                className="bpscSsHeader"
                data-align={header?.alignment || "center"}
              >
                {header?.showBadge && (
                  <RichText
                    tagName="div"
                    className="bpscSsBadge"
                    value={header?.badge || ""}
                    onChange={(val) => update("header", val, "badge")}
                    placeholder={ __( 'Badge...', 'section-collection' ) }
                    allowedFormats={[]}
                  />
                )}
                <RichText
                  tagName={TitleTag}
                  className="bpscSsTitle"
                  value={header?.title || ""}
                  onChange={(val) => update("header", val, "title")}
                  placeholder={ __( 'Section title...', 'section-collection' ) }
                  allowedFormats={["core/bold", "core/italic"]}
                />
                <RichText
                  tagName="div"
                  className="bpscSsDescription"
                  value={header?.description || ""}
                  onChange={(val) => update("header", val, "description")}
                  placeholder={ __( 'Section description...', 'section-collection' ) }
                  allowedFormats={["core/bold", "core/italic", "core/link"]}
                />
              </div>
            )}

            {upcoming.length > 0 ? (
              <div className="bpscSsGrid">
                {upcoming.map((e) => {
                  const i = indexOf(e);
                  return (
                    <div
                      key={i}
                      onClick={() => setActiveEvent(i)}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter") {
                          setActiveEvent(i);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      style={
                        activeEvent === i
                          ? {
                              outline: "2px solid rgb(35, 26, 216)",
                              outlineOffset: "6px",
                              borderRadius: "12px",
                            }
                          : undefined
                      }
                    >
                      <EventCard
                        event={e}
                        eventBox={eventBox}
                        button={button}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bpscSsEmpty">{__("No upcoming events", "section-collection")}</div>
            )}

            {pastEventsMode === "archive" && past.length > 0 && (
              <details className="bpscSsArchive" open>
                <summary>
                  {archiveLabel || __("Past Events", "section-collection")} ({past.length})
                </summary>
                <div className="bpscSsGrid">
                  {past.map((e) => {
                    const i = indexOf(e);
                    return (
                      <div
                        key={i}
                        onClick={() => setActiveEvent(i)}
                        onKeyDown={(ev) => {
                          if (ev.key === "Enter") {
                            setActiveEvent(i);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        style={
                          activeEvent === i
                            ? {
                                outline: "2px solid #4f46e5",
                                outlineOffset: "3px",
                                borderRadius: "16px",
                              }
                            : undefined
                        }
                      >
                        <EventCard
                          event={e}
                          eventBox={eventBox}
                          button={button}
                          isPast={true}
                        />
                      </div>
                    );
                  })}
                </div>
              </details>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default withSelect((select) => {
  const editor = select("core/editor");
  const deviceType =
    editor && editor.getDeviceType ? editor.getDeviceType() : "Desktop";
  return {
    device: (deviceType || "Desktop").toLowerCase(),
  };
})(Edit);
