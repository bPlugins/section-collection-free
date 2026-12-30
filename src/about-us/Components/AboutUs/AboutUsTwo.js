import i18n from '../../../utils/editorText';
import { updateData } from "../../utils/functions";
import RichText, { inEditor, clean } from "../../../utils/RichTextLite";
import { MediaUpload, MediaUploadCheck, Button } from "../../../utils/EditorLite";
import { safeIcon } from '../../../utils/security';

const AboutUsTwo = ({ attributes, setAttributes, device }) => {
  const { themeSl } = attributes;

  const { about, styles } = attributes || {};
  const { items, heading, isOpenLinkInNewTab } = about || {};
  const { images, title, button } = heading || {};
  const { text } = button || {};

  const isEditor = inEditor();

  // Parsed in a separate document, so nothing in the text can load or run.
  const hasAnchorLink = (description) => {
    const doc = new DOMParser().parseFromString(String(description), "text/html");
    return doc.querySelector("a") !== null;
  };

  const updatedisOpenLinkInNewTab = { ...isOpenLinkInNewTab };
  about?.items?.forEach((item) => {
    if (
      hasAnchorLink(item.description) &&
      !(item.id in updatedisOpenLinkInNewTab)
    ) {
      updatedisOpenLinkInNewTab[item.id] = false;
    }
  });

  const imageSet = images?.[device] || images?.desktop;

  const onSelectImage = (media, index) => {
    if (!media || !media.url) return;

    const updatedImages = Array.isArray(about?.heading?.images?.[device])
      ? about.heading.images[device].map((img, i) =>
          i === index ? { ...img, url: media.url } : img
        )
      : [{ url: media.url }];

    setAttributes({
      about: {
        ...about,
        heading: {
          ...about.heading,
          images: {
            ...about.heading.images,
            [device]: updatedImages,
          },
        },
      },
    });
  };

  return (
    <div className={`about-us ${themeSl}`}>
      <div className="bg-body p-4 p-md-12 rounded-4">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5 col-xl-6">
            <div className="row g-4">
              <div className="col-sm-6">
                {isEditor &&
                Array.isArray(imageSet) &&
                imageSet.length > 0 &&
                imageSet[0]?.url ? (
                  <>
                    <MediaUploadCheck>
                      <MediaUpload
                        onSelect={(media) => onSelectImage(media, 0)}
                        allowedTypes={["image"]}
                        value={imageSet[0]?.url}
                        render={({ open }) => (
                          <div onClick={open} style={{ cursor: "pointer" }}>
                            {imageSet[0]?.url ? (
                              <img
                                className="img-fluid"
                                src={imageSet[0].url}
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
                ) : Array.isArray(imageSet) &&
                  imageSet.length > 0 &&
                  imageSet[0]?.url ? (
                  <img
                    src={imageSet[0]?.url}
                    alt=""
                    className="img-fluid"
                  />
                ) : null}
              </div>
              <div className="col-sm-6">
                {isEditor &&
                Array.isArray(imageSet) &&
                imageSet.length > 0 &&
                imageSet[1]?.url ? (
                  <>
                    <MediaUploadCheck>
                      <MediaUpload
                        onSelect={(media) => onSelectImage(media, 1)}
                        allowedTypes={["image"]}
                        value={imageSet[1]?.url}
                        render={({ open }) => (
                          <div onClick={open} style={{ cursor: "pointer" }}>
                            {imageSet[1]?.url ? (
                              <img
                                className="img-fluid"
                                src={imageSet[1].url}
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
                ) : Array.isArray(imageSet) &&
                  imageSet.length > 1 &&
                  imageSet[1]?.url ? (
                  <img
                    src={imageSet[1]?.url}
                    alt=""
                    className="img-fluid"
                  />
                ) : null}
              </div>
              <div className="col-12">
                {isEditor &&
                Array.isArray(imageSet) &&
                imageSet.length > 0 &&
                imageSet[2]?.url ? (
                  <>
                    <MediaUploadCheck>
                      <MediaUpload
                        onSelect={(media) => onSelectImage(media, 2)}
                        allowedTypes={["image"]}
                        value={imageSet[2]?.url}
                        render={({ open }) => (
                          <div onClick={open} style={{ cursor: "pointer" }}>
                            {imageSet[2]?.url ? (
                              <img
                                className="img-fluid"
                                src={imageSet[2].url}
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
                ) : Array.isArray(imageSet) &&
                  imageSet.length > 0 &&
                  imageSet[2]?.url ? (
                  <img
                    src={imageSet[2]?.url}
                    alt=""
                    className="img-fluid"
                  />
                ) : null}
              </div>
            </div>
          </div>

          <div className="col-lg-7 col-xl-6">
            <span className="badge text-bg-primary">
              <span
                className="fs-16 badge-icon flex-shrink-0"
                dangerouslySetInnerHTML={{
                  __html: safeIcon( styles?.heading?.button?.icon?.svg ),
                }}
              />

              {isEditor ? (
                <RichText
                  className="d-inline-block badge-text"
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
                        heading: {
                          ...heading,
                          button: { ...button, text },
                        },
                      },
                    });
                  }}
                />
              ) : (
                <span className="d-inline-block badge-text" dangerouslySetInnerHTML={{ __html: clean( text ) }} />
              )}
            </span>

            {isEditor ? (
              <RichText
                tagName="h4"
                className="mt-2 mb-12 about-title"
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
              <h4 className="mt-2 mb-12 about-title" dangerouslySetInnerHTML={{ __html: clean( title ) }} />
            )}

            <div className="row g-4">
              {items?.map((item, index) => {
                const targetValue = isOpenLinkInNewTab?.[item.id]
                  ? "_blank"
                  : "_self";

                const hasLink = hasAnchorLink(item.description);

                return (
                  <div key={index} className="col-sm-6">
                    <span
                      className="fs-32 lh-1 mb-3 item-icon"
                      dangerouslySetInnerHTML={{
                        __html: safeIcon( item?.image?.url ),
                      }}
                    />

                    {isEditor ? (
                      <RichText
                        tagName="h6"
                        className="fs-20 mb-2 item-title"
                        value={item?.title}
                        onChange={(title) => {
                          setAttributes({
                            about: {
                              ...about,
                              items: updateData(items, title, index, "title"),
                            },
                          });
                        }}
                        placeholder={ i18n.__( 'Enter title', 'section-collection' ) }
                        keepPlaceholderOnFocus={true}
                        allowedFormats={[
                          "core/bold",
                          "core/italic",
                          "core/link",
                          "core/text-color",
                        ]}
                      />
                    ) : (
                      <h6 className="fs-20 mb-2 item-title" dangerouslySetInnerHTML={{ __html: clean( item?.title ) }} />
                    )}

                    {isEditor ? (
                      <RichText
                        className="mb-0 fs-14 item-description"
                        placeholder={ i18n.__( 'Enter description', 'section-collection' ) }
                        allowedFormats={[
                          "core/bold",
                          "core/italic",
                          "core/link",
                          "core/text-color",
                        ]}
                        keepPlaceholderOnFocus={true}
                        tagName="p"
                        value={item.description}
                        onChange={(description) => {
                          setAttributes({
                            about: {
                              ...about,
                              items: updateData(
                                items,
                                description,
                                index,
                                "description"
                              ),
                            },
                          });
                        }}
                      />
                    ) : (
                      <div
                        className="mb-0 fs-14 item-description"
                        dangerouslySetInnerHTML={{
                          __html: hasLink
                            ? clean( item.description ).replace(
                                /<a /g,
                                `<a rel="noopener noreferrer" target="${targetValue}" `
                              )
                            : clean( item.description ),
                        }}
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
  );
};

export default AboutUsTwo;
