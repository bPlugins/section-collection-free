import { useId } from "@wordpress/element";
import { sanitizeHTML } from "../../../../../../bpl-tools/utils/common";
import { safeHref } from '../../../../utils/security';
import { cssColor } from "../../../../utils/cssSafe";

// 2.0.15: the wrapper was a <main> (a page has one main landmark already) — now a <div>; a card without a link
// was still a link to "#" that opened the same page in a new tab — now plain text; every image had the same
// made-up alt text; the front end loaded the whole block editor (which also threw an error for visitors); the glow colour was fixed orange — now a setting; SVG filter ids were shared by every card.

// cards 3-4, 9-10, 15-16 … span two columns (the 1-1-2 / 2-1-1 pattern)
const isWide = ( n ) => [ 3, 4 ].includes( ( ( n - 1 ) % 6 ) + 1 );

// renderTitle( info, index ) is passed by the editor (RichText); the front end prints the saved title.
const Title = ({ value }) => (
  <h3 className="infoGridTitle" dangerouslySetInnerHTML={{ __html: sanitizeHTML( value || "" ) }} />
);

const InfoGrid = ({ attributes, renderTitle }) => {
  const { infoGrid = [], styles } = attributes;
  const glow = cssColor( styles?.column?.glowColor ) || "#F65C34";
  const uid = String( useId() ).replace( /[^a-zA-Z0-9_-]/g, "" );

  return (
    <div className="infoGridWrapper">
      <div className="infoGridGrid">
        {infoGrid.map((info, index) => {
          const cardNumber = index + 1;
          const url = info?.link?.url?.trim();
          const newTab = !!info?.link?.isOpenNewTab;
          const sid = `bpscIg${ uid }${ index }`;
          return (
            <article
              key={index}
              className={`infoGridCard ${ isWide( cardNumber ) ? "infoGridCardcardExtraRow" : "" }`}
            >
              {renderTitle ? (
                renderTitle( info, index )
              ) : url ? (
                <a
                  href={ safeHref( url ) }
                  target={ newTab ? "_blank" : undefined }
                  rel={ newTab ? "noopener noreferrer" : undefined }
                  className="titleLink"
                >
                  <Title value={info?.title} />
                </a>
              ) : (
                <Title value={info?.title} />
              )}

              {info?.image && (
                <div className="infoGridMedia">
                  <img src={info.image} alt="" loading="lazy" decoding="async" />
                </div>
              )}

              {info?.lightShape && (
                <svg
                  width="401"
                  height="339"
                  viewBox="0 0 401 339"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="columnsThreeSvg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g filter={`url(#${ sid }f)`}>
                    <path d="M426.5 138.5L39.5 337.5L238.5 -30H426.5V138.5Z" fill={`url(#${ sid }g)`} />
                  </g>
                  <defs>
                    <filter id={`${ sid }f`} x="0.5" y="-69" width="465" height="445.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                      <feGaussianBlur stdDeviation="19.5" />
                    </filter>
                    <radialGradient
                      id={`${ sid }g`}
                      cx="0"
                      cy="0"
                      r="1"
                      gradientUnits="userSpaceOnUse"
                      gradientTransform="translate(392 -21.5) rotate(137.88) scale(513.655 234.565)"
                    >
                      <stop stopColor={glow} offset="0" />
                      <stop offset="0.986083" stopColor={glow} stopOpacity="0" />
                    </radialGradient>
                  </defs>
                </svg>
              )}

              {info?.blurGlowEllipse && (
                <svg
                  viewBox="0 0 649 339"
                  xmlns="http://www.w3.org/2000/svg"
                  className="columnsFourSvg"
                  aria-hidden="true"
                  focusable="false"
                >
                  <g filter={`url(#${ sid }e)`}>
                    <ellipse cx="327.847" cy="275.71" rx="350.847" ry="211.71" fill={glow} fillOpacity="0.2" />
                  </g>
                  <defs>
                    <filter id={`${ sid }e`} x="-173" y="-86" width="1001.7" height="723.421" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                      <feGaussianBlur stdDeviation="75" />
                    </filter>
                  </defs>
                </svg>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default InfoGrid;
