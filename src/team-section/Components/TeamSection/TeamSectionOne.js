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
const socialName = ( url ) => {
  try { return new URL( url ).hostname.replace( /^www\./, "" ); } catch ( e ) { return "Social profile"; }
};

const TeamSectionOne = ({ attributes, setAttributes }) => {
  const isEditor = inEditor();
  const { styleSl, team } = attributes;
  const { heading, items } = team;

  return (
    <div className={`team-section ${styleSl}`}>
      <section className="speakers-section-three">
        <div className="container">
          <div className="sec-title text-center">
            {isEditor ? (
              <RichText
                className="title"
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
              <span className="title" dangerouslySetInnerHTML={{ __html: clean( heading?.subtitle ) }} />
            )}

            {isEditor ? (
              <RichText
                tagName="h2"
                placeholder={ i18n.__( 'Enter subtitle', 'section-collection' ) }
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
              <h2 dangerouslySetInnerHTML={{ __html: clean( heading?.title ) }} />
            )}
          </div>
          <div className="row">
            {items?.map((item, index) => (
              <div
                key={index}
                className="speaker-block-three col-xl-3 col-lg-4 col-md-6 col-sm-12 wow fadeInUp"
              >
                <div className="inner-box">
                  <div className="image-box">
                    <figure className="image">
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
                              <div onClick={open} style={{ cursor: "pointer" }}>
                                {item?.image ? (
                                  <img src={item?.image} alt={ plain( item?.name ) } />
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
                        <TeamLink item={item}>
                          <img src={item?.image} alt={ plain( item?.name ) } />
                        </TeamLink>
                      )}
                    </figure>
                  </div>
                  <div className="info-box">
                    <h4 className="name">
                      {isEditor ? (
                        <RichText
                          tagName="a"
                          className="link d-block fs-18 fw-bold mb-1 text-heading hover:text-primary"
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
                                  iIndex === index ? { ...i, name: newName } : i
                                ),
                              },
                            });
                          }}
                        />
                      ) : (
                        <TeamLink item={item} dangerouslySetInnerHTML={{ __html: clean( item?.name ) }} />
                      )}
                    </h4>

                    {isEditor ? (
                      <RichText
                        tagName="span"
                        className="designation"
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
                                  ? {
                                      ...i,
                                      role: newRole,
                                    }
                                  : i
                              ),
                            },
                          });
                        }}
                      />
                    ) : (
                      <span className="designation" dangerouslySetInnerHTML={{ __html: clean( item?.role ) }} />
                    )}
                  </div>

                  <div className="social-box">
                    <ul className="social-links social-icon-colored">
                      {item?.socialLinks?.map((social, index) => (
                        <li key={index}>
                          {isEditor ? (
                            <a style={{ cursor: "pointer" }}>
                              <div
                                className="social-icon"
                                dangerouslySetInnerHTML={{
                                  __html: safeIcon( social?.platform ),
                                }}
                              />
                            </a>
                          ) : (
                            <a
                              // 2.0.15: an icon without a real address ("#") is shown but is no longer a link to nowhere
                              href={ hasLink( social?.url ) ? safeHref( social.url ) : undefined }
                              aria-label={ hasLink( social?.url ) ? socialName( social?.url ) : undefined }
                              target={ hasLink( social?.url ) && item?.isSocialLinksNewTab ? "_blank" : undefined }
                              rel={ hasLink( social?.url ) && item?.isSocialLinksNewTab ? "noopener noreferrer" : undefined }
                            >
                              <div
                                className="social-icon"
                                dangerouslySetInnerHTML={{
                                  __html: safeIcon( social?.platform ),
                                }}
                              />
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamSectionOne;
