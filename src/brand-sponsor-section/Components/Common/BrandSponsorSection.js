import { useState } from 'react';
import { safeHref } from '../../../utils/security';

// 2.0.15: a sponsor without a URL was still a link (to "#"); a sponsor without a logo showed a broken image — it
// now shows the name; new options: show names under the logos, keep logos in colour (grayscale was always on);
// a logo that fails to load (blocked or moved image) shows the sponsor name instead of an empty card; the
// default sponsors are now invented logos built into the block (they were real brands hot-linked from Wikimedia,
// which some visitors could not load); turning the floating animation off is now a class (it used to print an empty, invalid @keyframes rule).

const BrandSponsorSection = ({ attributes }) => {
  const { sponsors = [], sectionHeader, options = {} } = attributes || {};
  const [ failed, setFailed ] = useState( {} );
  const classes = [
    "bpsc-bs-section",
    options.isAnimation === false ? "bpsc-bs-still" : "",
    options.isGrayscale === false ? "bpsc-bs-colour" : "",
    options.showName ? "bpsc-bs-names" : "",
  ].filter( Boolean ).join( " " );

  return (
    <section className={classes}>
      <div className="bpsc-bs-container">
        {sectionHeader?.isHide !== true && (
          <>
            <h2 className="bpsc-bs-title">{sectionHeader?.title}</h2>
            {sectionHeader?.description && <p className="bpsc-bs-subtitle">{sectionHeader.description}</p>}
          </>
        )}

        <div className="bpsc-bs-grid">
          {sponsors.map((sponsor, index) => {
            const url = String( sponsor?.url || "" ).trim();
            const inner = (
              <>
                <span className="bpsc-bs-mark">
                  {sponsor?.logo && ! failed[ sponsor.logo ] ? (
                    <img
                      src={sponsor.logo}
                      alt={sponsor?.name || ""}
                      loading="lazy"
                      decoding="async"
                      onError={() => setFailed( ( f ) => ( { ...f, [ sponsor.logo ]: true } ) )}
                    />
                  ) : (
                    <span className="bpsc-bs-mark-text">{sponsor?.name}</span>
                  )}
                </span>
                {options.showName && sponsor?.logo && sponsor?.name && (
                  <span className="bpsc-bs-label">{sponsor.name}</span>
                )}
              </>
            );
            return (
              <div key={index} className="bpsc-bs-card">
                {url && url !== "#" ? (
                  <a
                    className="bpsc-bs-item"
                    href={ safeHref( url ) }
                    target={options.isNewTab ? "_blank" : undefined}
                    rel={options.isNewTab ? "noopener noreferrer" : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="bpsc-bs-item">{inner}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BrandSponsorSection;
