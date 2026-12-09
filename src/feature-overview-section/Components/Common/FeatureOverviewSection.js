import { sanitizeHTML } from "../../../../../bpl-tools/utils/common";
import { safeHref } from '../../../utils/security';

// 2.0.15: the front end imported the editor's RichText and InnerBlocks, which loaded the whole block editor for
// visitors (heavier pages and an error) — the editor now passes its own parts in via `edit`; the image alt text was
// always "3D Viewer" — the product name is the heading beside it, so the image is now decorative (empty alt); the button showed (and linked to "#") without a
// link — it now shows only with a title and a link; a missing image no longer shows a broken image.
// 2.1.0: the default link became "#" (placeholder), so "#" counts as a link again — otherwise
// every section that kept the default would lose its button after updating.

const FeatureOverviewSection = ({ attributes, innerContent, edit }) => {
  const { featureItem, options = {} } = attributes || {};
  const { image, rightConts } = featureItem || {};
  const url = String( rightConts?.btn?.url || "" ).trim();
  const showBtn = rightConts?.btn?.title && url;

  return (
    <div className="bp-sc-feature-overview-section">
      <div className="product-card">
        {image && (
          <div className="product-image-container">
            <img src={image} alt="" className="product-image" loading="lazy" decoding="async" />
          </div>
        )}

        <div className="product-details">
          {edit ? edit.inner() : <div dangerouslySetInnerHTML={{ __html: innerContent }} />}
        </div>

        <div className="product-section">
          <div className="product-overview">
            {edit ? edit.title() : rightConts?.title && <h3 className="overview-title">{rightConts.title}</h3>}
            <ul className="overview-stats">
              {( rightConts?.features || [] ).map( ( list, inx ) =>
                edit ? edit.item( list, inx ) : <li key={inx} dangerouslySetInnerHTML={{ __html: sanitizeHTML( list ) }} />
              )}
            </ul>
            {showBtn && (
              <div className="product-cta">
                <a
                  href={ safeHref( url ) }
                  className="cta-button"
                  target={options.isNewTab ? "_blank" : undefined}
                  rel={options.isNewTab ? "noopener noreferrer" : undefined}
                >
                  {rightConts.btn.title}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureOverviewSection;
