import i18n from '../../../utils/editorText';
import React from "react";
import RichText, { inEditor, clean } from "../../../utils/RichTextLite";
import { MediaUpload, MediaUploadCheck, Button } from "../../../utils/EditorLite";
import { safeHref, safeIcon } from '../../../utils/security';

// 2.0.15: a missing link ("", "#" or the default "https://") was still a link to nowhere — the name and photo now
// stay plain (an <a> without href keeps the same look but is not a link). Text is cleaned before it is shown.
const hasLink = ( u ) => {
  const s = String( u || "" ).trim();
  return !! s && s !== "#" && ! /^https?:\/\/?$/i.test( s );
};
const TeamLink = ( { item, children, ...rest } ) =>
  hasLink( item?.portfoloLink )
    ? <a href={ safeHref( item.portfoloLink ) } target={ item?.isOpenNewTab ? "_blank" : undefined } rel={ item?.isOpenNewTab ? "noopener noreferrer" : undefined } { ...rest }>{ children }</a>
    : <a { ...rest }>{ children }</a>;
const plain = ( html ) => String( html || "" ).replace( /<[^>]*>/g, "" );

const TeamSectionDefault = ({ attributes, setAttributes }) => {
  const isEditor = inEditor();
  const { styleSl, team } = attributes;
  const { items, heading } = team;

  return (
    <>
      <div
        className={`section-space-top team-section ${styleSl} section-space-xsm-bottom`}
      >
        <div className="bg-body-tertiary">
          <div className="section-space-md-bottom">
            <div className="container">
              <div className="row g-4 justify-content-center">
                <div className="col-md-10 col-lg-8">
                  <div className="text-center">
                    <span className="btn btn-sm align-items-center bg-primary-emphasis hover:bg-primary-emphasis text-primary-subtle hover:text-primary-subtle cursor-default mb-4">
                      <span
                        className="align-middle fs-20 flex-shrink-0"
                        dangerouslySetInnerHTML={{
                          __html: safeIcon( heading?.icon ),
                        }}
                      />
                      {isEditor ? (
                        <RichText
                          className="d-inline-block flex-grow-1 fw-medium subtitleText"
                          tagName="span"
                          placeholder={ i18n.__( 'Enter subtitle', 'section-collection' ) }
                          allowedFormats={[
                            "core/bold",
                            "core/italic",
                            "core/link",
                            "core/text-color",
                          ]}
                          keepPlaceholderOnFocus={true}
                          value={heading?.subtitle}
                          onChange={(newSubTitle) => {
                            setAttributes({
                              team: {
                                ...team,
                                heading: {
                                  ...heading,
                                  subtitle: newSubTitle,
                                },
                              },
                            });
                          }}
                        />
                      ) : (
                        <span className="d-inline-block flex-grow-1 fw-medium subtitle" dangerouslySetInnerHTML={{ __html: clean( heading?.subtitle ) }} />
                      )}
                    </span>

                    {isEditor ? (
                      <RichText
                        className="mb-0 mx-auto title"
                        tagName="h3"
                        placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                        allowedFormats={[
                          "core/bold",
                          "core/italic",
                          "core/link",
                          "core/text-color",
                        ]}
                        keepPlaceholderOnFocus={true}
                        value={heading?.title}
                        onChange={(newTitle) => {
                          setAttributes({
                            team: {
                              ...team,
                              heading: {
                                ...heading,
                                title: newTitle,
                              },
                            },
                          });
                        }}
                      />
                    ) : (
                      <h3 className="mb-0 mx-auto title" dangerouslySetInnerHTML={{ __html: clean( heading?.title ) }} />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row g-4">
              {items?.map((item, index) => {
                return (
                  <div key={index} className="col-sm-6 col-lg-4 col-xl-3">
                      <div className="team-member-1">
                        <div className="rounded overflow-hidden">
                          {isEditor && items?.length > 0 ? (
                            <MediaUploadCheck>
                              <MediaUpload
                                onSelect={(media) =>
                                  setAttributes({
                                    team: {
                                      ...team,
                                      items: items.map((item, i) =>
                                        i === index
                                          ? { ...item, image: media?.url }
                                          : item
                                      ),
                                    },
                                  })
                                }
                                allowedTypes={["image"]}
                                value={item?.image}
                                render={({ open }) => (
                                  <div
                                    onClick={open}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {item?.image ? (
                                      <img
                                        className="w-100 h-100 object-fit-cover transition team-member-1__img"
                                        src={item?.image}
                                        alt={ plain( item?.name ) }
                                      />
                                    ) : (
                                      <Button variant="primary">
                                        { i18n.__( 'Select Image', 'section-collection' ) }
                                      </Button>
                                    )}
                                  </div>
                                )}
                              />
                            </MediaUploadCheck>
                          ) : (
                            <img
                              src={item?.image}
                              alt={ plain( item?.name ) }
                              className="w-100 h-100 object-fit-cover transition team-member-1__img"
                            />
                          )}
                        </div>
                        <div className="team-member-1__content px-2 px-sm-4 px-xl-2 px-xxl-4 z-1 position-relative">
                          <div className="d-flex align-items-center gap-3 rounded bg-light-subtle p-4 px-sm-6 px-lg-4 shadow-sm">
                            <div className="flex-grow-1">
                              {isEditor ? (
                                <RichText
                                  tagName="a"
                                  className="link d-block fs-18 fw-bold mb-1 text-heading hover:text-primary name"
                                  placeholder={ i18n.__( 'Enter Name', 'section-collection' ) }
                                  allowedFormats={[
                                    "core/bold",
                                    "core/italic",
                                    "core/link",
                                    "core/text-color",
                                  ]}
                                  keepPlaceholderOnFocus={true}
                                  value={item?.name}
                                  onChange={(newName) => {
                                    setAttributes({
                                      team: {
                                        ...team,
                                        items: items.map((i, iIndex) =>
                                          iIndex === index
                                            ? { ...i, name: newName }
                                            : i
                                        ),
                                      },
                                    });
                                  }}
                                />
                              ) : (
                                <TeamLink item={item} className="link d-block fs-18 fw-bold mb-1 text-heading hover:text-primary name" dangerouslySetInnerHTML={{ __html: clean( item?.name ) }} />
                              )}

                              {isEditor ? (
                                <RichText
                                  tagName="p"
                                  className="mb-0 fs-14 role"
                                  placeholder={ i18n.__( 'Enter Role', 'section-collection' ) }
                                  allowedFormats={[
                                    "core/bold",
                                    "core/italic",
                                    "core/link",
                                    "core/text-color",
                                  ]}
                                  keepPlaceholderOnFocus={true}
                                  value={item?.role}
                                  onChange={(newRole) => {
                                    setAttributes({
                                      team: {
                                        ...team,
                                        items: items.map((i, iIndex) =>
                                          iIndex === index
                                            ? { ...i, role: newRole }
                                            : i
                                        ),
                                      },
                                    });
                                  }}
                                />
                              ) : (
                                <p className="mb-0 fs-14 role" dangerouslySetInnerHTML={{ __html: clean( item?.role ) }} />
                              )}
                            </div>

                            {isEditor ? (
                              <div className="flex-shrink-0">
                                <a className="btn btn-sm btn-icon btn-primary-subtle rounded-circle">
                                  <div
                                    className="d-flex align-items-center link-icon justify-content-center"
                                    dangerouslySetInnerHTML={{
                                      __html: safeIcon( item?.icon ),
                                    }}
                                  />
                                </a>
                              </div>
                            ) : (
                              <div className="flex-shrink-0">
                                <TeamLink item={item} className="btn btn-sm btn-icon btn-primary-subtle rounded-circle" aria-label={ plain( item?.name ) }>
                                  <div
                                    className="d-flex align-items-center link-icon justify-content-center"
                                    dangerouslySetInnerHTML={{
                                      __html: safeIcon( item?.icon ),
                                    }}
                                  />
                                </TeamLink>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeamSectionDefault;
