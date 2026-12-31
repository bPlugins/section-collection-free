import { __ } from '@wordpress/i18n';
import { useBlockProps, RichText } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import { useState } from "react";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import LeafletMap from "../Common/LeafletMap";
import { updateData } from "../../utils/functions";
import { safeIcon, safeTag } from '../../../utils/security';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const { alignment, header, contacts, button, map, marker, layout } =
    attributes;

  const [activeContact, setActiveContact] = useState(0);

  const blockProps = useBlockProps({
    id: `block-${clientId}`,
  });

  const update = (key, val, ...path) => {
    setAttributes({
      [key]: updateData(attributes[key], val, ...path),
    });
  };

  const TitleTag = safeTag( header?.titleTag, 'h2' );

  return (
    <>
      <Settings
        attributes={attributes}
        setAttributes={setAttributes}
        clientId={clientId}
        device={device || "desktop"}
        activeContact={activeContact}
        setActiveContact={setActiveContact}
      />

      <div {...blockProps}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <div className="bpscMsSection" data-alignment={alignment || "left"}>
          <div className="bpscMsWrapper">
            <div
              className="bpscMsInner"
              data-layout={layout?.mode || "side-by-side-right"}
            >
              <div className="bpscMsContent">
                {header?.show && (
                  <div className="bpscMsHeader">
                    {header?.showBadge && (
                      <RichText
                        tagName="div"
                        className="bpscMsBadge"
                        value={header?.badge || ""}
                        onChange={(val) => update("header", val, "badge")}
                        placeholder={ __( 'Badge...', 'section-collection' ) }
                        allowedFormats={[]}
                      />
                    )}
                    <RichText
                      tagName={TitleTag}
                      className="bpscMsTitle"
                      value={header?.title || ""}
                      onChange={(val) => update("header", val, "title")}
                      placeholder={ __( 'Section title...', 'section-collection' ) }
                      allowedFormats={["core/bold", "core/italic"]}
                    />
                    <RichText
                      tagName="div"
                      className="bpscMsDescription"
                      value={header?.description || ""}
                      onChange={(val) => update("header", val, "description")}
                      placeholder={ __( 'Section description...', 'section-collection' ) }
                      allowedFormats={["core/bold", "core/italic", "core/link"]}
                    />
                  </div>
                )}

                {(contacts || []).length > 0 && (
                  <div className="bpscMsContacts">
                    {(contacts || []).map((c, i) => (
                      <div
                        className="bpscMsContactItem"
                        key={i}
                        onClick={() => setActiveContact(i)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            setActiveContact(i);
                          }
                        }}
                        role="button"
                        tabIndex={0}
                        style={
                          activeContact === i
                            ? {
                                outline: "2px solid #4f46e5",
                                outlineOffset: "4px",
                                borderRadius: "4px",
                              }
                            : undefined
                        }
                      >
                        {c?.icon && (
                          <div
                            className="bpscMsContactIcon"
                            dangerouslySetInnerHTML={{
                              __html: safeIcon( c.icon ),
                            }}
                          />
                        )}
                        <div className="bpscMsContactBody">
                          <div className="bpscMsContactLabel">{c.label}</div>
                          <div className="bpscMsContactValue">{c.value}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {button?.show && (
                  <div className="bpscMsButton">
                    {button?.icon && button?.iconPosition === "before" && (
                      <span
                        className="bpscMsButtonIcon"
                        dangerouslySetInnerHTML={{
                          __html: safeIcon( button.icon ),
                        }}
                      />
                    )}
                    <RichText
                      tagName="span"
                      className="bpscMsButtonText"
                      value={button?.text || ""}
                      onChange={(val) => update("button", val, "text")}
                      placeholder={ __( 'Button text...', 'section-collection' ) }
                      allowedFormats={[]}
                    />
                    {button?.icon && button?.iconPosition === "after" && (
                      <span
                        className="bpscMsButtonIcon"
                        dangerouslySetInnerHTML={{
                          __html: safeIcon( button.icon ),
                        }}
                      />
                    )}
                  </div>
                )}
              </div>

              <div className="bpscMsMap">
                <LeafletMap
                  map={map}
                  marker={marker}
                  blockId={`block-${clientId}`}
                  isEditor={true}
                />
              </div>
            </div>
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
