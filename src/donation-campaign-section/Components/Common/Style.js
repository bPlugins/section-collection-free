import { getBackgroundCSS, getBoxCSS, getMultiShadowCSS, getTypoCSS } from '../../../../../bpl-tools/utils/getCSS';
import { cssAttributes } from "../../../utils/cssSafe";

/**
 * Section background defaults. `getBackgroundCSS()` leaves `background-size`
 * unset when none is picked, so default image backgrounds to cover / centred.
 */
function withBackgroundDefaults( bg ) {
	if ( ! bg || 'image' !== bg.type ) return bg;
	return {
		...bg,
		size: bg.size || 'cover',
		position: bg.position || 'center center',
		repeat: bg.repeat || 'no-repeat',
	};
}

const FLEX_ALIGN = { left: 'flex-start', center: 'center', right: 'flex-end' };

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		background,
		sectionPadding,
		sectionMargin,
		sectionRadius,
		sectionShadow,
		contentMaxWidth,
		alignment,
		cardStyle,
		cardPadding,
		eyebrowStyle,
		headingStyle,
		descriptionStyle,
		raisedStyle,
		statsStyle,
		meterStyle,
		chipStyle,
		toggleStyle,
		inputStyle,
		buttonStyle,
		secondaryStyle,
		supporterStyle,
		finePrintStyle,
		imageStyle,
	} = attributes;

	const mainSl      = `#${ id }`;
	// Background / padding / margin / radius / shadow live on the FULL-WIDTH
	// band (.bpsc-dc-section), never on the constrained container.
	const sectionSl   = `${ mainSl } .bpsc-dc-section`;
	const containerSl = `${ sectionSl } .bpsc-dc-container`;
	const cardSl      = `${ sectionSl } .bpsc-dc-card`;
	const eyebrowSl   = `${ sectionSl } .bpsc-dc-eyebrow`;
	const headingSl   = `${ sectionSl } .bpsc-dc-heading`;
	const descSl      = `${ sectionSl } .bpsc-dc-description`;
	const raisedSl    = `${ sectionSl } .bpsc-dc-raised`;
	const goalSl      = `${ sectionSl } .bpsc-dc-goal, ${ sectionSl } .bpsc-dc-ring-goal`;
	const figLabelSl  = `${ sectionSl } .bpsc-dc-fig-label, ${ sectionSl } .bpsc-dc-stat-label`;
	const statValueSl = `${ sectionSl } .bpsc-dc-stat-value`;
	const chipSl      = `${ sectionSl } .bpsc-dc-chip`;
	const toggleSl    = `${ sectionSl } .bpsc-dc-toggle-btn`;
	const inputSl     = `${ sectionSl } .bpsc-dc-input`;
	const btnSl       = `${ sectionSl } .bpsc-dc-btn`;
	const btn2Sl      = `${ sectionSl } .bpsc-dc-btn-secondary`;
	const supportSl   = `${ sectionSl } .bpsc-dc-supporter`;
	const fineSl      = `${ sectionSl } .bpsc-dc-fineprint`;
	const imageSl     = `${ sectionSl } .bpsc-dc-image`;

	const barHeight = meterStyle?.height || '14px';
	const ringSize = meterStyle?.ringSize || '200px';
	const ringThickness = meterStyle?.ringThickness ?? 10;
	const inputHeight = '48px';

	const alignCSS = ( device ) => {
		const a = alignment?.[ device ] || 'left';
		const flex = FLEX_ALIGN[ a ] || 'flex-start';
		return `
			${ cardSl } { text-align: ${ a }; }
			${ sectionSl } .bpsc-dc-chips,
			${ sectionSl } .bpsc-dc-toggle,
			${ sectionSl } .bpsc-dc-actions,
			${ sectionSl } .bpsc-dc-ring { justify-content: ${ flex }; }
			${ sectionSl } .bpsc-dc-custom { margin-inline: ${ 'center' === a ? 'auto' : ( 'right' === a ? 'auto 0' : '0 auto' ) }; }
			${ sectionSl } .bpsc-dc-amounts { align-items: ${ flex }; }
		`;
	};

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
				${ getTypoCSS( '', eyebrowStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', headingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', descriptionStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', raisedStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', statsStyle?.valueTypo )?.googleFontLink || '' }
				${ getTypoCSS( '', statsStyle?.labelTypo )?.googleFontLink || '' }
				${ getTypoCSS( '', chipStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', toggleStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', inputStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', buttonStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', secondaryStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', supporterStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', finePrintStyle?.typo )?.googleFontLink || '' }

				${ getTypoCSS( eyebrowSl, eyebrowStyle?.typo )?.styles || '' }
				${ getTypoCSS( headingSl, headingStyle?.typo )?.styles || '' }
				${ getTypoCSS( descSl, descriptionStyle?.typo )?.styles || '' }
				${ getTypoCSS( raisedSl, raisedStyle?.typo )?.styles || '' }
				${ getTypoCSS( `${ goalSl }, ${ statValueSl }`, statsStyle?.valueTypo )?.styles || '' }
				${ getTypoCSS( figLabelSl, statsStyle?.labelTypo )?.styles || '' }
				${ getTypoCSS( `${ chipSl }, ${ sectionSl } .bpsc-dc-custom-currency`, chipStyle?.typo )?.styles || '' }
				${ getTypoCSS( toggleSl, toggleStyle?.typo )?.styles || '' }
				${ getTypoCSS( inputSl, inputStyle?.typo )?.styles || '' }
				${ getTypoCSS( btnSl, buttonStyle?.typo )?.styles || '' }
				${ getTypoCSS( btn2Sl, secondaryStyle?.typo )?.styles || '' }
				${ getTypoCSS( supportSl, supporterStyle?.typo )?.styles || '' }
				${ getTypoCSS( fineSl, finePrintStyle?.typo )?.styles || '' }

				${ sectionSl } {
					position: relative;
					${ getBackgroundCSS( withBackgroundDefaults( background ) ) }
					padding: ${ getBoxCSS( sectionPadding?.desktop ) };
					margin: ${ getBoxCSS( sectionMargin?.desktop ) };
					border-radius: ${ sectionRadius || 0 }px;
					box-shadow: ${ getMultiShadowCSS( sectionShadow ) };
				}

				${ containerSl } {
					max-width: ${ contentMaxWidth?.desktop || '1100px' };
					margin: 0;
					margin-inline: auto;
					position: relative;
				}

				${ alignCSS( 'desktop' ) }

				${ cardSl } {
					background-color: ${ cardStyle?.bg };
					border: 1px solid ${ cardStyle?.borderColor };
					border-radius: ${ cardStyle?.radius ?? 24 }px;
					box-shadow: ${ getMultiShadowCSS( cardStyle?.shadow ) };
					padding: ${ getBoxCSS( cardPadding?.desktop ) };
				}

				${ eyebrowSl } { color: ${ eyebrowStyle?.color }; }
				${ headingSl } { color: ${ headingStyle?.color }; }
				${ descSl }    { color: ${ descriptionStyle?.color }; }
				${ raisedSl }  { color: ${ raisedStyle?.color }; }
				${ goalSl }    { color: ${ statsStyle?.valueColor }; }
				${ figLabelSl } { color: ${ statsStyle?.labelColor }; }
				${ statValueSl } { color: ${ statsStyle?.valueColor }; }
				${ sectionSl } .bpsc-dc-stats { border-top: 1px solid ${ statsStyle?.dividerColor }; }
				${ sectionSl } .bpsc-dc-stat + .bpsc-dc-stat { border-left: 1px solid ${ statsStyle?.dividerColor }; }
				${ sectionSl } .bpsc-dc-meter { color: ${ meterStyle?.textColor }; }
				${ sectionSl } .bpsc-dc-reached { color: ${ meterStyle?.fill }; }

				${ sectionSl } .bpsc-dc-bar {
					height: ${ barHeight };
					background-color: ${ meterStyle?.track };
				}
				${ sectionSl } .bpsc-dc-meter-thermometer .bpsc-dc-bar {
					height: calc( ${ barHeight } * 1.6 );
					box-shadow: inset 0 0 0 2px ${ meterStyle?.track };
					background-color: transparent;
				}
				${ sectionSl } .bpsc-dc-bar-fill {
					background: linear-gradient( 90deg, ${ meterStyle?.fill }, ${ meterStyle?.fillEnd || meterStyle?.fill } );
				}
				${ sectionSl } .bpsc-dc-bubble {
					background-color: ${ meterStyle?.fill };
					color: ${ buttonStyle?.color };
				}
				${ sectionSl } .bpsc-dc-bubble::after { border-top-color: ${ meterStyle?.fill }; }
				${ sectionSl } .bpsc-dc-tick { background-color: ${ meterStyle?.track }; }
				${ sectionSl } .bpsc-dc-ring { width: 100%; }
				${ sectionSl } .bpsc-dc-ring-box { width: ${ ringSize }; max-width: 100%; }
				${ sectionSl } .bpsc-dc-ring-track { stroke: ${ meterStyle?.track }; stroke-width: ${ ringThickness }; }
				${ sectionSl } .bpsc-dc-ring-fill { stroke-width: ${ ringThickness }; }
				${ sectionSl } .bpsc-dc-stop-a { stop-color: ${ meterStyle?.fill }; }
				${ sectionSl } .bpsc-dc-stop-b { stop-color: ${ meterStyle?.fillEnd || meterStyle?.fill }; }

				${ chipSl } {
					background-color: ${ chipStyle?.bg };
					color: ${ chipStyle?.color };
					border: 2px solid ${ chipStyle?.borderColor };
					border-radius: ${ chipStyle?.radius ?? 12 }px;
				}
				${ chipSl }:hover { border-color: ${ chipStyle?.activeBorderColor }; }
				${ chipSl }.is-active {
					background-color: ${ chipStyle?.activeBg };
					color: ${ chipStyle?.activeColor };
					border-color: ${ chipStyle?.activeBorderColor };
				}
				${ sectionSl } .bpsc-dc-popular {
					background-color: ${ chipStyle?.popularBg };
					color: ${ chipStyle?.popularColor };
				}
				${ sectionSl } .bpsc-dc-amounts-label { color: ${ statsStyle?.labelColor }; }

				${ sectionSl } .bpsc-dc-toggle { background-color: ${ toggleStyle?.bg }; }
				${ toggleSl } { color: ${ toggleStyle?.color }; }
				${ toggleSl }.is-active {
					background-color: ${ toggleStyle?.activeBg };
					color: ${ toggleStyle?.activeColor };
				}

				${ inputSl } {
					background-color: ${ inputStyle?.bg };
					color: ${ inputStyle?.color };
					border: 2px solid ${ inputStyle?.borderColor };
					border-radius: ${ inputStyle?.radius ?? 12 }px;
					height: ${ inputHeight };
				}
				${ sectionSl } .bpsc-dc-custom-currency { color: ${ inputStyle?.placeholderColor }; }
				${ inputSl }::placeholder { color: ${ inputStyle?.placeholderColor }; opacity: 1; }
				${ inputSl }:focus {
					border-color: ${ inputStyle?.focusColor };
					box-shadow: 0 0 0 3px color-mix( in srgb, ${ inputStyle?.focusColor || '#059669' } 25%, transparent );
				}

				${ btnSl } {
					background-color: ${ buttonStyle?.bg };
					color: ${ buttonStyle?.color };
					border-radius: ${ buttonStyle?.radius ?? 12 }px;
					padding: ${ getBoxCSS( buttonStyle?.padding?.desktop ) };
					min-height: ${ buttonStyle?.height || '54px' };
					box-shadow: ${ getMultiShadowCSS( buttonStyle?.shadow ) };
				}
				${ btnSl }:hover {
					background-color: ${ buttonStyle?.hoverBg };
					color: ${ buttonStyle?.hoverColor };
				}

				${ btn2Sl } {
					color: ${ secondaryStyle?.color };
					border: 2px solid ${ secondaryStyle?.borderColor };
					border-radius: ${ secondaryStyle?.radius ?? 12 }px;
					min-height: ${ buttonStyle?.height || '54px' };
				}
				${ btn2Sl }:hover { background-color: ${ secondaryStyle?.hoverBg }; }

				${ sectionSl } .bpsc-dc-supporters { border-top: 1px solid ${ supporterStyle?.dividerColor }; }
				${ sectionSl } .bpsc-dc-supporters-title { color: ${ supporterStyle?.titleColor }; }
				${ sectionSl } .bpsc-dc-supporter + .bpsc-dc-supporter { border-top: 1px solid ${ supporterStyle?.dividerColor }; }
				${ sectionSl } .bpsc-dc-supporter-name,
				${ sectionSl } .bpsc-dc-supporter-amount { color: ${ supporterStyle?.nameColor }; }
				${ sectionSl } .bpsc-dc-supporter-meta { color: ${ supporterStyle?.metaColor }; }
				${ fineSl } { color: ${ finePrintStyle?.color }; }

				${ imageSl } { border-radius: ${ imageStyle?.radius ?? 24 }px; min-height: ${ imageStyle?.minHeight || '420px' }; }
				${ sectionSl } .bpsc-dc-image-placeholder {
					background: linear-gradient( 135deg, ${ meterStyle?.fillEnd || meterStyle?.fill }, ${ meterStyle?.fill } );
				}

				@media (min-width: 641px) and (max-width: 1024px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.tablet ) };
						margin: ${ getBoxCSS( sectionMargin?.tablet ) };
					}
					${ containerSl } { max-width: ${ contentMaxWidth?.tablet || contentMaxWidth?.desktop || '100%' }; }
					${ alignCSS( 'tablet' ) }
					${ cardSl } { padding: ${ getBoxCSS( cardPadding?.tablet ) }; }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.tablet ) }; }
				}

				@media (max-width: 640px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.mobile ) };
						margin: ${ getBoxCSS( sectionMargin?.mobile ) };
					}
					${ containerSl } { max-width: ${ contentMaxWidth?.mobile || '100%' }; }
					${ alignCSS( 'mobile' ) }
					${ cardSl } { padding: ${ getBoxCSS( cardPadding?.mobile ) }; }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.mobile ) }; }
				}
			` } }
		/>
	);
};

export default Style;
