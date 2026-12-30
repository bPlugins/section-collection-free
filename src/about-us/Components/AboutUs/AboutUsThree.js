import i18n from '../../../utils/editorText';
import React from "react";
import RichText, { inEditor, clean } from "../../../utils/RichTextLite";
import { MediaUpload, MediaUploadCheck, Button } from "../../../utils/EditorLite";
import { safeIcon } from '../../../utils/security';

const AboutUsThree = ({ attributes, setAttributes, device }) => {
  const { themeSl } = attributes;
  const { about, styles } = attributes || {};
  const { item, heading } = about || {};
  const { images, title, description, button } = heading || {};
  const { text } = button || {};

  const isEditor = inEditor();

  const imageSet = images?.[device] || images?.desktop;

  const onSelectImage = (media, index) => {
    if (!media || !media.url) return;

    setAttributes({
      about: {
        ...about,
        heading: {
          ...about.heading,
          images: {
            ...about.heading.images,
            [device]: about?.heading?.images[device].map((img, i) =>
              i === index ? { ...img, url: media.url } : img
            ),
          },
        },
      },
    });
  };

  return (
    <div className={`about-us ${themeSl}`}>
      <div className="section-space-top section-space-xsm-bottom bg-body-tertiary">
        <div className="container">
          <div className="row g-4 align-items-center justify-content-between">
            <div className="col-lg-6 col-xxl-5">
              <span className="btn btn-sm align-items-center bg-primary-emphasis hover:bg-primary-emphasis text-primary-subtle hover:text-primary-subtle cursor-default mb-4">
                <div
                  className="align-middle btn-icon fs-20 flex-shrink-0"
                  dangerouslySetInnerHTML={{
                    __html: safeIcon( styles?.heading?.button?.icon?.svg ),
                  }}
                />

                {isEditor ? (
                  <RichText
                    className="d-inline-block flex-grow-1 fw-medium btn-text"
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
                    onChange={(text) => {
                      setAttributes({
                        about: {
                          ...about,
                          heading: { ...heading, button: { ...button, text } },
                        },
                      });
                    }}
                  />
                ) : (
                  <span className="d-inline-block flex-grow-1 fw-medium btn-text" dangerouslySetInnerHTML={{ __html: clean( text ) }} />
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

              {isEditor ? (
                <RichText
                  tagName="p"
                  className="heading-description"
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
                <p className="heading-description" dangerouslySetInnerHTML={{ __html: clean( description ) }} />
              )}

              {isEditor ? (
                <RichText
                  tagName="h6"
                  className="item-title"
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
                    setAttributes({
                      about: { ...about, item: { ...item, title } },
                    });
                  }}
                />
              ) : (
                <h6 className="item-title" dangerouslySetInnerHTML={{ __html: clean( item?.title ) }} />
              )}

              {isEditor ? (
                <RichText
                  tagName="p"
                  className="mb-0 item-description"
                  placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                  allowedFormats={[
                    "core/bold",
                    "core/italic",
                    "core/link",
                    "core/text-color",
                  ]}
                  keepPlaceholderOnFocus={true}
                  value={item?.description}
                  onChange={(description) => {
                    setAttributes({
                      about: { ...about, item: { ...item, description } },
                    });
                  }}
                />
              ) : (
                <p className="mb-0 item-description" dangerouslySetInnerHTML={{ __html: clean( item?.description ) }} />
              )}
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                {imageSet?.map((image, index) => {
                  const columnClasses = [
                    "col-sm-7",
                    "col-sm-5",
                    "col-sm-5",
                    "col-sm-7",
                  ];
                  const assignedClass =
                    columnClasses[index % columnClasses.length];

                  return (
                    <div key={index} className={assignedClass}>
                      {isEditor
                        ? image?.url && (
                            <MediaUploadCheck>
                              <MediaUpload
                                onSelect={(media) =>
                                  onSelectImage(media, index)
                                }
                                allowedTypes={["image"]}
                                value={image?.url}
                                render={({ open }) => (
                                  <div
                                    onClick={open}
                                    style={{ cursor: "pointer" }}
                                  >
                                    {images?.[device] ? (
                                      <img
                                        className="img-fluid rounded-3 w-100"
                                        src={image?.url}
                                        alt=""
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
                          )
                        : image?.url && (
                            <img
                              src={image?.url}
                              alt=""
                              className="img-fluid rounded-3 w-100"
                            />
                          )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsThree;
