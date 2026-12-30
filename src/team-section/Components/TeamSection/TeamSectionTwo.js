import i18n from '../../../utils/editorText';
import React from "react";
import RichText, { inEditor, clean } from "../../../utils/RichTextLite";
import { MediaUpload, MediaUploadCheck, Button } from "../../../utils/EditorLite";
import { safeHref } from '../../../utils/security';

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

const TeamSectionTwo = ({ attributes, setAttributes }) => {
  const isEditor = inEditor();
  const { styleSl, team } = attributes;
  const { heading, items, headingNumberOfPerson } = team;

  return (
    <div className={`team-section ${styleSl}`}>
      <section id="team" className="text-center section">
        <div className="container">
          {isEditor ? (
            <h2>
              <RichText
                tagName="span"
                className="highlight_secondary"
                placeholder={ i18n.__( 'Enter subtitle', 'section-collection' ) }
                allowedFormats={[
                  "core/bold",
                  "core/italic",
                  "core/link",
                  "core/text-color",
                ]}
                keepPlaceholderOnFocus={true}
                value={heading?.highlightText}
                onChange={(newHighlightText) => {
                  setAttributes({
                    team: {
                      ...team,
                      heading: {
                        ...heading,
                        highlightText: newHighlightText,
                      },
                    },
                  });
                }}
              />
              &nbsp;
              <RichText
                tagName="span"
                placeholder={ i18n.__( 'Enter subtitle', 'section-collection' ) }
                allowedFormats={[
                  "core/bold",
                  "core/italic",
                  "core/link",
                  "core/text-color",
                ]}
                keepPlaceholderOnFocus={true}
                value={heading?.titleText}
                onChange={(newTitleText) => {
                  setAttributes({
                    team: {
                      ...team,
                      heading: {
                        ...heading,
                        titleText: newTitleText,
                      },
                    },
                  });
                }}
              />
            </h2>
          ) : (
            <h2>
              <span className="highlight_secondary" dangerouslySetInnerHTML={{ __html: clean( heading?.highlightText ) }} />{" "}<span dangerouslySetInnerHTML={{ __html: clean( heading?.titleText ) }} />
            </h2>
          )}

          {isEditor ? (
            <h5 className="team-description">
              <RichText
                tagName="span"
                placeholder={ i18n.__( 'Enter description', 'section-collection' ) }
                allowedFormats={[
                  "core/bold",
                  "core/italic",
                  "core/link",
                  "core/text-color",
                ]}
                keepPlaceholderOnFocus={true}
                value={heading?.descriptionLine1}
                onChange={(newDescriptionLine1) => {
                  setAttributes({
                    team: {
                      ...team,
                      heading: {
                        ...heading,
                        descriptionLine1: newDescriptionLine1,
                      },
                    },
                  });
                }}
              />
              <br />
              <RichText
                tagName="span"
                placeholder={ i18n.__( 'Enter description', 'section-collection' ) }
                allowedFormats={[
                  "core/bold",
                  "core/italic",
                  "core/link",
                  "core/text-color",
                ]}
                keepPlaceholderOnFocus={true}
                value={heading?.descriptionLine2}
                onChange={(newDescriptionLine2) => {
                  setAttributes({
                    team: {
                      ...team,
                      heading: {
                        ...heading,
                        descriptionLine2: newDescriptionLine2,
                      },
                    },
                  });
                }}
              />
            </h5>
          ) : (
            <h5 className="team-description">
              <span dangerouslySetInnerHTML={{ __html: clean( heading?.descriptionLine1 ) }} />
              <br />
              <span dangerouslySetInnerHTML={{ __html: clean( heading?.descriptionLine2 ) }} />
            </h5>
          )}

          <div className="hr big_size_hr invisible_hr">
            <i className="fa fa-"></i>
          </div>

          <div className="row">
            {items?.slice(0, headingNumberOfPerson).map((item, index) => (
              <div key={index} className="col-md-4 col-sm-12">
                <div className="team">
                  <div className="team-image">
                    {isEditor ? (
                      <MediaUploadCheck>
                        <MediaUpload
                          onSelect={(media) => {
                            setAttributes({
                              team: {
                                ...team,
                                items: items.map((i, iIndex) =>
                                  iIndex === index
                                    ? { ...i, image: media?.url }
                                    : i
                                ),
                              },
                            });
                          }}
                          allowedTypes={["image"]}
                          value={item?.image}
                          render={({ open }) => (
                            <div
                              onClick={open}
                              style={{
                                cursor: "pointer",
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {item?.image ? (
                                <img
                                  className="img-circle large img-responsive"
                                  src={item?.image}
                                  alt={ plain( item?.name ) }
                                />
                              ) : (
                                <Button variant="primary">{ i18n.__( 'Select Image', 'section-collection' ) }</Button>
                              )}
                            </div>
                          )}
                        />
                      </MediaUploadCheck>
                    ) : (
                      <TeamLink item={item} style={{ cursor: "pointer", display: "flex", justifyContent: "center", }}>
                        <img
                          src={item?.image}
                          className="img-circle large img-responsive"
                          alt={ plain( item?.name ) }
                        />
                      </TeamLink>
                    )}
                  </div>
                  <div className="team-content">
                    <div className="team-name">
                      {isEditor ? (
                        <a>
                          <RichText
                            tagName="h5"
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
                        </a>
                      ) : (
                        <TeamLink item={item}>
                          <h5 dangerouslySetInnerHTML={{ __html: clean( item?.name ) }} />
                        </TeamLink>
                      )}
                    </div>
                    {isEditor ? (
                      <RichText
                        tagName="div"
                        className="team-role"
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
                                iIndex === index ? { ...i, role: newRole } : i
                              ),
                            },
                          });
                        }}
                      />
                    ) : (
                      <div className="team-role" dangerouslySetInnerHTML={{ __html: clean( item?.role ) }} />
                    )}

                    <div className="team-description" dangerouslySetInnerHTML={{ __html: clean( item?.description ) }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hr invisible_hr">
            <i className="fa fa-"></i>
          </div>

          <div className="row">
            {items?.slice(headingNumberOfPerson).map((item, index) => (
              <div key={index} className="col-md-2 col-sm-4 col-xs-6">
                <div className="team">
                  <div className="team-image">
                    {isEditor ? (
                      <MediaUploadCheck>
                        <MediaUpload
                          onSelect={(media) => {
                            setAttributes({
                              team: {
                                ...team,
                                items: items?.map((i, iIndex) =>
                                  iIndex === index + 3
                                    ? { ...i, image: media?.url }
                                    : i
                                ),
                              },
                            });
                          }}
                          allowedTypes={["image"]}
                          value={item?.image}
                          render={({ open }) => (
                            <div
                              onClick={open}
                              style={{
                                cursor: "pointer",
                                display: "flex",
                                justifyContent: "center",
                              }}
                            >
                              {item?.image ? (
                                <img
                                  className="img-circle small img-responsive"
                                  src={item?.image}
                                  alt={ plain( item?.name ) }
                                />
                              ) : (
                                <Button variant="primary">{ i18n.__( 'Select Image', 'section-collection' ) }</Button>
                              )}
                            </div>
                          )}
                        />
                      </MediaUploadCheck>
                    ) : (
                      <TeamLink item={item} style={{ cursor: "pointer", display: "flex", justifyContent: "center", }}>
                        <img
                          src={item?.image}
                          className="img-circle small img-responsive"
                          alt={ plain( item?.name ) }
                        />
                      </TeamLink>
                    )}
                  </div>

                  <div className="team-content">
                    <div className="team-name">
                      {/* <h5 dangerouslySetInnerHTML={{ __html: clean( item?.name ) }} /> */}
                      {isEditor ? (
                        <RichText
                          tagName="h5"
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
                                  iIndex === index + 3
                                    ? { ...i, name: newName }
                                    : i
                                ),
                              },
                            });
                          }}
                        />
                      ) : (
                        <h5 dangerouslySetInnerHTML={{ __html: clean( item?.name ) }} />
                      )}
                    </div>
                    {isEditor ? (
                      <RichText
                        tagName="div"
                        className="team-role"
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
                                iIndex === index + 3
                                  ? { ...i, role: newRole }
                                  : i
                              ),
                            },
                          });
                        }}
                      />
                    ) : (
                      <div className="team-role" dangerouslySetInnerHTML={{ __html: clean( item?.role ) }} />
                    )}
                    <div className="team-description" dangerouslySetInnerHTML={{ __html: clean( item?.description ) }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="hr big_size_hr invisible_hr">
            <i className="fa fa-"></i>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeamSectionTwo;
