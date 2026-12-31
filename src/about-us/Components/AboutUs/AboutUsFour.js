import i18n from '../../../utils/editorText';
import React from "react";
import RichText, { inEditor, clean } from "../../../utils/RichTextLite";
import { MediaUpload, MediaUploadCheck, Button } from "../../../utils/EditorLite";
import { safeIcon } from '../../../utils/security';

const AboutUsFour = ({ attributes, setAttributes, device }) => {
  const { about, styles, themeSl } = attributes || {};
  const { items, heading } = about || {};
  const { image, title, description, button } = heading || {};
  const { text } = button || {};

  const isEditor = inEditor();

  const onSelectImage = (media) => {
    setAttributes({
      about: {
        ...about,
        heading: {
          ...heading,
          image: {
            ...heading.image,
            [device]: media.url,
          },
        },
      },
    });
  };

  return (
    <div className={`about-us ${themeSl}`}>
      <div
        className={`section-space-top section-space-xsm-bottom bg-body-tertiary`}
      >
        <div className="container">
          <div className="row g-4 justify-content-between align-items-center">
            <div className="col-lg-5">
              {isEditor
                ? image?.[device] && (
                    <>
                      <MediaUploadCheck>
                        <MediaUpload
                          onSelect={onSelectImage}
                          allowedTypes={["image"]}
                          value={image?.[device]}
                          render={({ open }) => (
                            <div onClick={open} style={{ cursor: "pointer" }}>
                              {image?.[device] ? (
                                <img
                                  className="img-fluid"
                                  src={image?.[device]}
                                  alt=""
                                />
                              ) : (
                                <Button variant="primary">{ i18n.__( 'Select Image', 'section-collection' ) }</Button>
                              )}
                            </div>
                          )}
                        />
                      </MediaUploadCheck>
                    </>
                  )
                : image?.mobile && (
                    <img
                      src={image?.mobile}
                      alt=""
                      className="img-fluid "
                    />
                  )}
            </div>
            <div className="col-lg-7 col-xxl-6">
              <span className="btn btn-sm align-items-center bg-primary-emphasis hover:bg-primary-emphasis text-primary-subtle hover:text-primary-subtle cursor-default mb-4">
                <span
                  className="align-middle btn-icon fs-20 flex-shrink-0"
                  dangerouslySetInnerHTML={{
                    __html: safeIcon( styles?.heading?.button?.icon?.svg ),
                  }}
                />

                {isEditor ? (
                  <RichText
                    className="d-inline-block btn-text flex-grow-1 fw-medium"
                    tagName="span"
                    placeholder={ i18n.__( 'Enter badge text', 'section-collection' ) }
                    allowedFormats={[
                      "core/bold",
                      "core/italic",
                      "core/link",
                      "core/text-color",
                    ]}
                    keepPlaceholderOnFocus={true}
                    value={text}
                    onChange={(btn) => {
                      setAttributes({
                        about: {
                          ...about,
                          heading: {
                            ...heading,
                            button: { ...button, text: btn },
                          },
                        },
                      });
                    }}
                  />
                ) : (
                  <span className="d-inline-block btn-text flex-grow-1 fw-medium" dangerouslySetInnerHTML={{ __html: clean( text ) }} />
                )}
              </span>
              {isEditor ? (
                <RichText
                  tagName="h3"
                  className="heading-title"
                  placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                  allowedFormats={[
                    "core/bold",
                    "core/italic",
                    "core/link",
                    "core/text-color",
                  ]}
                  keepPlaceholderOnFocus={true}
                  value={title}
                  onChange={(title) => {
                    setAttributes({
                      about: { ...about, heading: { ...heading, title } },
                    });
                  }}
                />
              ) : (
                <h3 className="heading-title" dangerouslySetInnerHTML={{ __html: clean( title ) }} />
              )}

              {/* Description */}
              {isEditor ? (
                <RichText
                  tagName="p"
                  className="heading-description mb-6"
                  placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                  allowedFormats={[
                    "core/bold",
                    "core/italic",
                    "core/link",
                    "core/text-color",
                  ]}
                  keepPlaceholderOnFocus={true}
                  value={description}
                  onChange={(description) => {
                    setAttributes({
                      about: { ...about, heading: { ...heading, description } },
                    });
                  }}
                />
              ) : (
                <p className="heading-description mb-6" dangerouslySetInnerHTML={{ __html: clean( description ) }} />
              )}

              <div className="row g-4">
                {items?.map((item, index) => (
                  <div key={index} className="col-md-6">
                    <ul className="list gap-5">
                      <li className="d-flex align-items-center gap-4">
                        <span
                          style={{ position: "relative" }}
                          className="btn btn-icon btn-xsm btn-primary-subtle rounded-circle cursor-default flex-shrink-0"
                        >
                          <div
                            className="item-icon"
                            style={{
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: "translate(-50%, -50%)",
                              width: "24px",
                              height: "24px",
                            }}
                            dangerouslySetInnerHTML={{
                              __html: safeIcon( item?.image?.url ),
                            }}
                          />
                        </span>

                        {isEditor ? (
                          <>
                            <RichText
                              tagName="h6"
                              className="mb-0 item-title"
                              placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                              allowedFormats={[
                                "core/bold",
                                "core/italic",
                                "core/link",
                                "core/text-color",
                              ]}
                              keepPlaceholderOnFocus={true}
                              value={item?.title}
                              onChange={(title) => {
                                const updatedItems = [...items];
                                updatedItems[index] = {
                                  ...updatedItems[index],
                                  title,
                                };
                                setAttributes({
                                  about: {
                                    ...about,
                                    items: updatedItems,
                                  },
                                });
                              }}
                            />
                            &nbsp;
                            <RichText
                              tagName="span"
                              className=" fs-16 text-body fw-normal item-description"
                              placeholder={ i18n.__( 'Enter description', 'section-collection' ) }
                              allowedFormats={[
                                "core/bold",
                                "core/italic",
                                "core/link",
                                "core/text-color",
                              ]}
                              keepPlaceholderOnFocus={true}
                              value={item?.description}
                              onChange={(description) => {
                                const updatedItems = [...items];
                                updatedItems[index] = {
                                  ...updatedItems[index],
                                  description,
                                };
                                setAttributes({
                                  about: {
                                    ...about,
                                    items: updatedItems,
                                  },
                                });
                              }}
                            />
                          </>
                        ) : (
                          <h6 className="mb-0 item-title">
                            <span dangerouslySetInnerHTML={{ __html: clean( item?.title ) }} />{"\u00a0"}
                            <span className="fs-16 item-description text-body fw-normal" dangerouslySetInnerHTML={{ __html: clean( item?.description ) }}>
                            </span>
                          </h6>
                        )}
                      </li>
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsFour;
