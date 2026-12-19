import { RichText, useBlockProps } from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n";
import { toHex } from "../utils/ksesColor";

/**
 * Shared save markup. `sealLabel` is passed in so the v1 deprecation (which
 * saved the "Money Back" literal, uppercased only via CSS) can reuse it.
 * `svgIcon` = the markup of 2.1.2 and earlier (inline SVG seal, colours as entered);
 * 2.1.3 saves a CSS-drawn seal and hex colours, which WordPress keeps for every user.
 */
export function renderSave(attributes, sealLabel, svgIcon = false) {
  const customColors = svgIcon
    ? attributes.customColors
    : Object.fromEntries(
        Object.entries(attributes.customColors || {}).map(([k, v]) => [k, toHex(v)])
      );
  const {
    title,
    content,
    ceoName,
    ceoDesignation,
    ceoPhoto,
    signature,
    customSeal,
    theme,
    customTypography,
    customSpacing,
    layout,
    showSeal,
    sealPosition,
  } = attributes;

  const blockProps = useBlockProps.save({
    className: `mbg-card mbg-theme-${theme} mbg-layout-${layout} mbg-seal-${sealPosition}`,
  });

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
    <div {...blockProps} style={getThemeStyles()}>
      <div className="mbg-inner-wrapper">
        {showSeal && (
          <div className="mbg-seal-wrapper">
            {customSeal ? (
              <div className="mbg-seal mbg-seal-custom">
                <img
                  src={customSeal.url}
                  alt={
                    customSeal.alt || __("Guarantee Seal", "section-collection")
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
                {svgIcon ? (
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
                ) : (
                  // 2.1.3: drawn with CSS (style.scss). WordPress removes inline <svg> when a user
                  // without unfiltered_html saves, and the block then showed as invalid.
                  <span className="mbg-seal-icon mbg-seal-icon--css" aria-hidden="true"></span>
                )}
                <div className="mbg-seal-text">
                  <span className="mbg-seal-percent">100%</span>
                  <span className="mbg-seal-label">
                    {sealLabel}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mbg-content">
          <RichText.Content
            tagName="h3"
            className="bpl-sc-mbg-title"
            value={title}
            style={getTitleStyles()}
          />

          <RichText.Content
            tagName="p"
            className="bpl-sc-mbg-text"
            value={content}
            style={getContentStyles()}
          />

          <div className="mbg-ceo">
            {ceoPhoto && (
              <div className="bpl-sc-mbg-ceo-photo">
                <img src={ceoPhoto.url} alt={ceoPhoto.alt || ceoName} />
              </div>
            )}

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
              {signature && (
                <div className="mbg-signature">
                  <img
                    src={signature.url}
                    alt={signature.alt || __("Signature", "section-collection")}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function save({ attributes }) {
  return renderSave(attributes, __("MONEY BACK", "section-collection"));
}
