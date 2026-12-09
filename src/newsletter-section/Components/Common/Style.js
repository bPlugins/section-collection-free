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
		iconStyle,
		eyebrowStyle,
		headingStyle,
		subheadingStyle,
		finePrintStyle,
		benefitStyle,
		proofStyle,
		inputStyle,
		buttonStyle,
		statusStyle,
		imageStyle,
	} = attributes;

	const mainSl      = `#${ id }`;
	// Background / padding / margin / radius / shadow live on the FULL-WIDTH
	// band (.bpsc-nl-section), never on the constrained container.
	const sectionSl   = `${ mainSl } .bpsc-nl-section`;
	const containerSl = `${ sectionSl } .bpsc-nl-container`;
	const copySl      = `${ sectionSl }:not(.bpsc-nl-style-5) .bpsc-nl-copy`;
	const copyAllSl   = `${ sectionSl } .bpsc-nl-copy`;
	const cardSl      = `${ sectionSl } .bpsc-nl-card`;
	const iconSl      = `${ sectionSl } .bpsc-nl-icon`;
	const eyebrowSl   = `${ sectionSl } .bpsc-nl-eyebrow`;
	const headingSl   = `${ sectionSl } .bpsc-nl-heading`;
	const subSl       = `${ sectionSl } .bpsc-nl-subheading`;
	const fineSl      = `${ sectionSl } .bpsc-nl-fineprint, ${ sectionSl } .bpsc-nl-consent label`;
	const linkSl      = `${ sectionSl } .bpsc-nl-privacy-link`;
	const benefitSl   = `${ sectionSl } .bpsc-nl-benefits li`;
	const benefitIcoSl = `${ sectionSl } .bpsc-nl-benefit-icon`;
	const proofTextSl = `${ sectionSl } .bpsc-nl-proof-text`;
	const avatarSl    = `${ sectionSl } .bpsc-nl-avatar`;
	const inputSl     = `${ sectionSl } .bpsc-nl-input`;
	const btnSl       = `${ sectionSl } .bpsc-nl-btn`;
	const statusSl    = `${ sectionSl } .bpsc-nl-status`;
	const imageSl     = `${ sectionSl } .bpsc-nl-image`;

	const iconSize = iconStyle?.size || '26px';
	const inputHeight = inputStyle?.height || '52px';

	const alignCSS = ( device ) => {
		const a = alignment?.[ device ] || 'center';
		return `
			${ copyAllSl } { text-align: ${ a }; }
			${ copySl } { align-items: ${ FLEX_ALIGN[ a ] || 'center' }; }
			${ sectionSl } .bpsc-nl-proof { justify-content: ${ FLEX_ALIGN[ a ] || 'center' }; }
			${ sectionSl } .bpsc-nl-status { justify-content: ${ FLEX_ALIGN[ a ] || 'center' }; }
		`;
	};

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
				${ getTypoCSS( '', eyebrowStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', headingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', subheadingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', finePrintStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', benefitStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', proofStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', inputStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', buttonStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', statusStyle?.typo )?.googleFontLink || '' }

				${ getTypoCSS( eyebrowSl, eyebrowStyle?.typo )?.styles || '' }
				${ getTypoCSS( headingSl, headingStyle?.typo )?.styles || '' }
				${ getTypoCSS( subSl, subheadingStyle?.typo )?.styles || '' }
				${ getTypoCSS( fineSl, finePrintStyle?.typo )?.styles || '' }
				${ getTypoCSS( benefitSl, benefitStyle?.typo )?.styles || '' }
				${ getTypoCSS( proofTextSl, proofStyle?.typo )?.styles || '' }
				${ getTypoCSS( inputSl, inputStyle?.typo )?.styles || '' }
				${ getTypoCSS( btnSl, buttonStyle?.typo )?.styles || '' }
				${ getTypoCSS( statusSl, statusStyle?.typo )?.styles || '' }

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
					border-radius: ${ cardStyle?.radius ?? 20 }px;
				}

				${ iconSl } {
					color: ${ iconStyle?.color };
					background-color: ${ iconStyle?.bg };
					width: calc( ${ iconSize } * 2 );
					height: calc( ${ iconSize } * 2 );
				}
				${ iconSl } svg { width: ${ iconSize }; height: ${ iconSize }; }

				${ eyebrowSl }  { color: ${ eyebrowStyle?.color }; }
				${ headingSl }  { color: ${ headingStyle?.color }; }
				${ subSl }      { color: ${ subheadingStyle?.color }; }
				${ fineSl }     { color: ${ finePrintStyle?.color }; }
				${ linkSl }     { color: ${ finePrintStyle?.linkColor }; }
				${ benefitSl }  { color: ${ benefitStyle?.color }; }
				${ benefitIcoSl } { color: ${ benefitStyle?.iconColor }; }
				${ proofTextSl } { color: ${ proofStyle?.color }; }
				${ avatarSl }   { border-color: ${ proofStyle?.ringColor }; }

				${ inputSl } {
					background-color: ${ inputStyle?.bg };
					color: ${ inputStyle?.color };
					border: ${ inputStyle?.borderWidth || '1px' } solid ${ inputStyle?.borderColor };
					border-radius: ${ inputStyle?.radius ?? 10 }px;
					height: ${ inputHeight };
				}
				${ inputSl }::placeholder { color: ${ inputStyle?.placeholderColor }; opacity: 1; }
				${ inputSl }:focus {
					border-color: ${ inputStyle?.focusColor };
					box-shadow: 0 0 0 3px color-mix( in srgb, ${ inputStyle?.focusColor || '#4f46e5' } 25%, transparent );
				}
				${ inputSl }[aria-invalid="true"] { border-color: ${ statusStyle?.error }; }

				${ btnSl } {
					background-color: ${ buttonStyle?.bg };
					color: ${ buttonStyle?.color };
					border-radius: ${ buttonStyle?.radius ?? 10 }px;
					padding: ${ getBoxCSS( buttonStyle?.padding?.desktop ) };
					height: ${ inputHeight };
					box-shadow: ${ getMultiShadowCSS( buttonStyle?.shadow ) };
				}
				${ btnSl }:hover:not( :disabled ) {
					background-color: ${ buttonStyle?.hoverBg };
					color: ${ buttonStyle?.hoverColor };
				}

				${ statusSl }-success { color: ${ statusStyle?.success }; }
				${ statusSl }-error   { color: ${ statusStyle?.error }; }

				${ imageSl } { border-radius: ${ imageStyle?.radius ?? 16 }px; min-height: ${ imageStyle?.minHeight || '320px' }; }

				@media (min-width: 641px) and (max-width: 1024px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.tablet ) };
						margin: ${ getBoxCSS( sectionMargin?.tablet ) };
					}
					${ containerSl } {
						max-width: ${ contentMaxWidth?.tablet || contentMaxWidth?.desktop || '100%' };
					}
					${ alignCSS( 'tablet' ) }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.tablet ) }; }
				}

				@media (max-width: 640px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.mobile ) };
						margin: ${ getBoxCSS( sectionMargin?.mobile ) };
					}
					${ containerSl } {
						max-width: ${ contentMaxWidth?.mobile || '100%' };
					}
					${ alignCSS( 'mobile' ) }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.mobile ) }; }
				}
			` } }
		/>
	);
};

export default Style;
