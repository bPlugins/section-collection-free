import {
  InspectorControls,
  MediaUpload,
  MediaUploadCheck,
  RichText,
  useBlockProps,
} from "@wordpress/block-editor";
import {
  Button,
  PanelBody,
  RangeControl,
  SelectControl,
  TextControl,
  ToggleControl,
} from "@wordpress/components";
import { useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import { ColorPalette } from "../utils/wpComponents";
import "./editor.scss";

const THEMES = [
  { label: __("Classic", "section-collection"), value: "classic" },
  { label: __("Modern", "section-collection"), value: "modern" },
  { label: __("Elegant", "section-collection"), value: "elegant" },
  { label: __("Bold", "section-collection"), value: "bold" },
  { label: __("Minimal", "section-collection"), value: "minimal" },
  { label: __("Custom", "section-collection"), value: "custom" },
];

const TEMPLATES = [
  { label: __("Default", "section-collection"), value: "default" },
  { label: __("E-commerce Store", "section-collection"), value: "ecommerce" },
  { label: __("Online Course", "section-collection"), value: "course" },
  { label: __("SaaS Product", "section-collection"), value: "saas" },
  {
    label: __("Consulting Service", "section-collection"),
    value: "consulting",
  },
];

const LAYOUTS = [
  { label: __("Left Aligned", "section-collection"), value: "left" },
  { label: __("Center Aligned", "section-collection"), value: "center" },
  { label: __("Right Aligned", "section-collection"), value: "right" },
];

const SEAL_POSITIONS = [
  { label: __("Left Side", "section-collection"), value: "left" },
  { label: __("Right Side", "section-collection"), value: "right" },
  { label: __("Center Top", "section-collection"), value: "center-top" },
  { label: __("Top Right", "section-collection"), value: "top-right" },
  { label: __("Top Left", "section-collection"), value: "top-left" },
];

const TEMPLATE_DATA = {
  default: {
    title: "100% Money Back Guarantee",
    content:
      "We stand behind our product with a no-questions-asked 30-day money back guarantee. If you're not completely satisfied, we'll refund your purchase in full.",
    ceoName: "John Smith",
    ceoDesignation: "CEO & Founder",
  },
  ecommerce: {
    title: "30-Day Money Back Promise",
    content:
      "Shop with confidence! If you're not 100% satisfied with your purchase, return it within 30 days for a full refund. No hassle, no questions asked. Your satisfaction is our guarantee.",
    ceoName: "Sarah Johnson",
    ceoDesignation: "Founder & CEO",
  },
  course: {
    title: "60-Day Learning Guarantee",
    content:
      "Enroll risk-free! If you don't see results or aren't satisfied with the course content within 60 days, we'll give you a full refund. We're committed to your success.",
    ceoName: "Michael Chen",
    ceoDesignation: "Head Instructor",
  },
  saas: {
    title: "90-Day Success Guarantee",
    content:
      "Try our platform completely risk-free for 90 days. If our software doesn't deliver the results we promise, we'll refund your subscription—no questions asked.",
    ceoName: "Emily Rodriguez",
    ceoDesignation: "CEO",
  },
  consulting: {
    title: "100% Satisfaction Guarantee",
    content:
      "We're so confident in our consulting services that if you're not completely satisfied after our first session, you don't pay. Your success is our mission.",
    ceoName: "David Williams",
    ceoDesignation: "Lead Consultant",
  },
};

export default function Edit({ attributes, setAttributes }) {
  const {
    title,
    content,
    ceoName,
    ceoDesignation,
    ceoPhoto,
    signature,
    customSeal,
    theme,
    template,
    customColors,
    customTypography,
    customSpacing,
    layout,
    showSeal,
    sealPosition,
  } = attributes;

  const [activePanel, setActivePanel] = useState("theme");

  const blockProps = useBlockProps({
    className: `mbg-card mbg-theme-${theme} mbg-layout-${layout} mbg-seal-${sealPosition}`,
  });

  const applyTemplate = (templateValue) => {
    const templateData = TEMPLATE_DATA[templateValue];
    if (templateData) {
      setAttributes({
        template: templateValue,
        title: templateData.title,
        content: templateData.content,
        ceoName: templateData.ceoName,
        ceoDesignation: templateData.ceoDesignation,
      });
    }
  };

  const getThemeStyles = () => {
    if (theme === "custom") {
      return {
        backgroundColor: customColors.background,
        color: customColors.text,
        borderColor: customColors.border,
        borderWidth: `${customSpacing.borderWidth}px`,
        padding: `${customSpacing.padding}px`,
        gap: `${customSpacing.gap}px`,
      };
    }
    return {};
  };

  const getTitleStyles = () => {
    if (theme === "custom") {
      return {
        color: customColors.title,
        fontSize: `${customTypography.titleSize}px`,
      };
    }
    return {};
  };

  const getContentStyles = () => {
    if (theme === "custom") {
      return {
        fontSize: `${customTypography.contentSize}px`,
      };
    }
    return {};
  };

  return (
    <>
      <InspectorControls>
        <PanelBody
          title={__("Theme & Template", "section-collection")}
          initialOpen={activePanel === "theme"}
          onToggle={() => setActivePanel("theme")}
        >
          <SelectControl
            label={__("Theme", "section-collection")}
            value={theme}
            options={THEMES}
            onChange={(value) => setAttributes({ theme: value })}
          />
          <SelectControl
            label={__("Template", "section-collection")}
            value={template}
            options={TEMPLATES}
            onChange={applyTemplate}
            help={__("Select a pre-designed template", "section-collection")}
          />
          <SelectControl
            label={__("Layout", "section-collection")}
            value={layout}
            options={LAYOUTS}
            onChange={(value) => setAttributes({ layout: value })}
          />
        </PanelBody>

        <PanelBody
          title={__("Guarantee Seal", "section-collection")}
          initialOpen={false}
        >
          <ToggleControl
            label={__("Show Seal", "section-collection")}
            checked={showSeal}
            onChange={(value) => setAttributes({ showSeal: value })}
          />
          {showSeal && (
            <>
              <SelectControl
                label={__("Seal Position", "section-collection")}
                value={sealPosition}
                options={SEAL_POSITIONS}
                onChange={(value) => setAttributes({ sealPosition: value })}
                help={__(
                  "Choose where to display the guarantee seal",
                  "section-collection"
                )}
              />
              <MediaUploadCheck>
                <div className="bpl-sc-mbg-media-control">
                  <p>
                    <strong>
                      {__("Custom Seal Image", "section-collection")}
                    </strong>
                  </p>
                  <MediaUpload
                    onSelect={(media) =>
                      setAttributes({
                        customSeal: {
                          url: media.url,
                          id: media.id,
                          alt: media.alt,
                        },
                      })
                    }
                    allowedTypes={["image"]}
                    value={customSeal?.id}
                    render={({ open }) => (
                      <div className="bpl-sc-mbg-media-preview">
                        {customSeal ? (
                          <>
                            <img
                              src={customSeal.url}
                              alt={
                                customSeal.alt ||
                                __("Custom Seal", "section-collection")
                              }
                              style={{
                                width: "100px",
                                height: "100px",
                                objectFit: "contain",
                              }}
                            />
                            <div className="bpl-sc-mbg-media-actions">
                              <Button onClick={open} variant="secondary">
                                {__("Change Image", "section-collection")}
                              </Button>
                              <Button
                                onClick={() =>
                                  setAttributes({ customSeal: null })
                                }
                                variant="secondary"
                                isDestructive
                              >
                                {__("Use Default", "section-collection")}
                              </Button>
                            </div>
                          </>
                        ) : (
                          <Button onClick={open} variant="secondary">
                            {__("Upload Custom Seal", "section-collection")}
                          </Button>
                        )}
                      </div>
                    )}
                  />
                  <p className="description">
                    {__(
                      "Upload your own seal image or use the default badge",
                      "section-collection"
                    )}
                  </p>
                </div>
              </MediaUploadCheck>
            </>
          )}
        </PanelBody>

        <PanelBody
          title={__("CEO Information", "section-collection")}
          initialOpen={false}
        >
          <TextControl
            label={__("CEO Name", "section-collection")}
            value={ceoName}
            onChange={(value) => setAttributes({ ceoName: value })}
          />
          <TextControl
            label={__("Designation", "section-collection")}
            value={ceoDesignation}
            onChange={(value) => setAttributes({ ceoDesignation: value })}
          />
          <MediaUploadCheck>
            <div className="bpl-sc-mbg-media-control">
              <p>
                <strong>{__("CEO Photo", "section-collection")}</strong>
              </p>
              <MediaUpload
                onSelect={(media) =>
                  setAttributes({
                    ceoPhoto: { url: media.url, id: media.id, alt: media.alt },
                  })
                }
                allowedTypes={["image"]}
                value={ceoPhoto?.id}
                render={({ open }) => (
                  <div className="bpl-sc-mbg-media-preview">
                    {ceoPhoto ? (
                      <>
                        <img
                          src={ceoPhoto.url}
                          alt={ceoPhoto.alt || ceoName}
                          style={{
                            width: "100px",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "50%",
                          }}
                        />
                        <div className="bpl-sc-mbg-media-actions">
                          <Button onClick={open} variant="secondary">
                            {__("Change Photo", "section-collection")}
                          </Button>
                          <Button
                            onClick={() => setAttributes({ ceoPhoto: null })}
                            variant="secondary"
                            isDestructive
                          >
                            {__("Remove", "section-collection")}
                          </Button>
                        </div>
                      </>
                    ) : (
                      <Button onClick={open} variant="secondary">
                        {__("Upload CEO Photo", "section-collection")}
                      </Button>
                    )}
                  </div>
                )}
              />
            </div>
          </MediaUploadCheck>
          <MediaUploadCheck>
            <div className="bpl-sc-mbg-media-control">
              <p>
                <strong>{__("Signature", "section-collection")}</strong>
              </p>
              <MediaUpload
                onSelect={(media) =>
                  setAttributes({
                    signature: { url: media.url, id: media.id, alt: media.alt },
                  })
                }
                allowedTypes={["image"]}
                value={signature?.id}
                render={({ open }) => (
                  <div className="bpl-sc-mbg-media-preview">
                    {signature ? (
                      <>
                        <img
                          src={signature.url}
                          alt={
                            signature.alt ||
                            __("Signature", "section-collection")
                          }
                          style={{
                            maxWidth: "150px",
                            maxHeight: "60px",
                            objectFit: "contain",
                          }}
                        />
                        <div className="bpl-sc-mbg-media-actions">
                          <Button onClick={open} variant="secondary">
                            {__("Change Signature", "section-collection")}
                          </Button>
                          <Button
                            onClick={() => setAttributes({ signature: null })}
                            variant="secondary"
                            isDestructive
                          >
                            {__("Remove", "section-collection")}
                          </Button>
                        </div>
                      </>
                    ) : (
                      <Button onClick={open} variant="secondary">
                        {__("Upload Signature", "section-collection")}
                      </Button>
                    )}
                  </div>
                )}
              />
            </div>
          </MediaUploadCheck>
        </PanelBody>

        {theme === "custom" && (
          <>
            <PanelBody
              title={__("Colors", "section-collection")}
              initialOpen={false}
            >
              <p>
                <strong>{__("Background Color", "section-collection")}</strong>
              </p>
              <ColorPalette
                value={customColors.background}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, background: value },
                  })
                }
              />
              <p>
                <strong>{__("Title Color", "section-collection")}</strong>
              </p>
              <ColorPalette
                value={customColors.title}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, title: value },
                  })
                }
              />
              <p>
                <strong>{__("Text Color", "section-collection")}</strong>
              </p>
              <ColorPalette
                value={customColors.text}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, text: value },
                  })
                }
              />
              <p>
                <strong>{__("Border Color", "section-collection")}</strong>
              </p>
              <ColorPalette
                value={customColors.border}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, border: value },
                  })
                }
              />
              <p>
                <strong>
                  {__("Seal Background Color", "section-collection")}
                </strong>
              </p>
              <ColorPalette
                value={customColors.seal}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, seal: value },
                  })
                }
              />
              <p>
                <strong>{__("Seal Text Color", "section-collection")}</strong>
              </p>
              <ColorPalette
                value={customColors.sealText}
                onChange={(value) =>
                  setAttributes({
                    customColors: { ...customColors, sealText: value },
                  })
                }
              />
            </PanelBody>

            <PanelBody
              title={__("Typography", "section-collection")}
              initialOpen={false}
            >
              <RangeControl
                label={__("Title Size", "section-collection")}
                value={customTypography.titleSize}
                onChange={(value) =>
                  setAttributes({
                    customTypography: { ...customTypography, titleSize: value },
                  })
                }
                min={16}
                max={48}
              />
              <RangeControl
                label={__("Content Size", "section-collection")}
                value={customTypography.contentSize}
                onChange={(value) =>
                  setAttributes({
                    customTypography: {
                      ...customTypography,
                      contentSize: value,
                    },
                  })
                }
                min={12}
                max={24}
              />
              <RangeControl
                label={__("Name Size", "section-collection")}
                value={customTypography.nameSize}
                onChange={(value) =>
                  setAttributes({
                    customTypography: { ...customTypography, nameSize: value },
                  })
                }
                min={14}
                max={28}
              />
              <RangeControl
                label={__("Designation Size", "section-collection")}
                value={customTypography.designationSize}
                onChange={(value) =>
                  setAttributes({
                    customTypography: {
                      ...customTypography,
                      designationSize: value,
                    },
                  })
                }
                min={10}
                max={20}
              />
            </PanelBody>

            <PanelBody
              title={__("Spacing & Borders", "section-collection")}
              initialOpen={false}
            >
              <RangeControl
                label={__("Padding", "section-collection")}
                value={customSpacing.padding}
                onChange={(value) =>
                  setAttributes({
                    customSpacing: { ...customSpacing, padding: value },
                  })
                }
                min={10}
                max={80}
              />
              <RangeControl
                label={__("Border Width", "section-collection")}
                value={customSpacing.borderWidth}
                onChange={(value) =>
                  setAttributes({
                    customSpacing: { ...customSpacing, borderWidth: value },
                  })
                }
                min={0}
                max={10}
              />
            </PanelBody>
          </>
        )}
      </InspectorControls>

      <div {...blockProps} style={getThemeStyles()}>
        <div className="mbg-inner-wrapper">
          {showSeal && (
            <div className="mbg-seal-wrapper">
              {customSeal ? (
                <div className="mbg-seal mbg-seal-custom">
                  <img
                    src={customSeal.url}
                    alt={
                      customSeal.alt ||
                      __("Guarantee Seal", "section-collection")
                    }
                  />
                </div>
              ) : (
                <div
                  className="mbg-seal"
                  style={
                    theme === "custom"
                      ? {
                          backgroundColor: customColors.seal,
                          color: customColors.sealText,
                        }
                      : {}
                  }
                >
                  <svg viewBox="0 0 100 100" className="mbg-seal-icon">
                    <circle
                      cx="50"
                      cy="50"
                      r="45"
                      fill="currentColor"
                      opacity="0.1"
                    />
                    <path
                      d="M50 20 L60 40 L80 45 L65 60 L68 80 L50 70 L32 80 L35 60 L20 45 L40 40 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <div className="mbg-seal-text">
                    <span className="mbg-seal-percent">100%</span>
                    <span className="mbg-seal-label">
                      {__("MONEY BACK", "section-collection")}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mbg-content">
            <RichText
              tagName="h3"
              className="bpl-sc-mbg-title"
              value={title}
              onChange={(value) => setAttributes({ title: value })}
              placeholder={__("Enter guarantee title...", "section-collection")}
              style={getTitleStyles()}
            />

            <RichText
              tagName="p"
              className="bpl-sc-mbg-text"
              value={content}
              onChange={(value) => setAttributes({ content: value })}
              placeholder={__(
                "Enter guarantee description...",
                "section-collection"
              )}
              style={getContentStyles()}
            />

            <div className="mbg-ceo">
              <MediaUploadCheck>
                <MediaUpload
                  onSelect={(media) =>
                    setAttributes({
                      ceoPhoto: {
                        url: media.url,
                        id: media.id,
                        alt: media.alt,
                      },
                    })
                  }
                  allowedTypes={["image"]}
                  value={ceoPhoto?.id}
                  render={({ open }) => (
                    <div className="bpl-sc-mbg-ceo-photo">
                      {ceoPhoto ? (
                        <img src={ceoPhoto.url} alt={ceoPhoto.alt || ceoName} />
                      ) : (
                        <Button
                          onClick={open}
                          className="bpl-sc-mbg-photo-placeholder"
                        >
                          {__("+ Photo", "section-collection")}
                        </Button>
                      )}
                    </div>
                  )}
                />
              </MediaUploadCheck>

              <div className="mbg-ceo-info">
                <div
                  className="mbg-ceo-name"
                  style={
                    theme === "custom"
                      ? { fontSize: `${customTypography.nameSize}px` }
                      : {}
                  }
                >
                  {ceoName}
                </div>
                <div
                  className="mbg-ceo-designation"
                  style={
                    theme === "custom"
                      ? { fontSize: `${customTypography.designationSize}px` }
                      : {}
                  }
                >
                  {ceoDesignation}
                </div>
                <MediaUploadCheck>
                  <MediaUpload
                    onSelect={(media) =>
                      setAttributes({
                        signature: {
                          url: media.url,
                          id: media.id,
                          alt: media.alt,
                        },
                      })
                    }
                    allowedTypes={["image"]}
                    value={signature?.id}
                    render={({ open }) => (
                      <div className="mbg-signature">
                        {signature ? (
                          <img
                            src={signature.url}
                            alt={
                              signature.alt ||
                              __("Signature", "section-collection")
                            }
                          />
                        ) : (
                          <Button
                            onClick={open}
                            variant="link"
                            className="bpl-sc-mbg-signature-placeholder"
                          >
                            {__("+ Add Signature", "section-collection")}
                          </Button>
                        )}
                      </div>
                    )}
                  />
                </MediaUploadCheck>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
