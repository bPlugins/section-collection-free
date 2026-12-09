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
		layout,
		cardStyle,
		panelStyle,
		eyebrowStyle,
		headingStyle,
		textStyle,
		formTitleStyle,
		finePrintStyle,
		infoItemStyle,
		socialStyle,
		labelStyle,
		inputStyle,
		buttonStyle,
		statusStyle,
		imageStyle,
	} = attributes;

	// Everything is scoped to the INNER section element, never to the block root.
	const sectionSl = `#${ id } .bpsc-cf-section`;
	const wrapSl = `${ sectionSl } .bpsc-cf-wrap`;
	const splitSl = `${ sectionSl } .bpsc-cf-split`;
	const cardSl = `${ sectionSl } .bpsc-cf-card`;
	const panelSl = `${ sectionSl } .bpsc-cf-panel`;
	const formColSl = `${ sectionSl } .bpsc-cf-formcol`;
	const eyebrowSl = `${ sectionSl } .bpsc-cf-eyebrow`;
	const headingSl = `${ sectionSl } .bpsc-cf-heading`;
	const textSl = `${ sectionSl } .bpsc-cf-text`;
	const formTitleSl = `${ sectionSl } .bpsc-cf-form-title`;
	const fineSl = `${ sectionSl } .bpsc-cf-fineprint, ${ sectionSl } .bpsc-cf-consent label`;
	const linkSl = `${ sectionSl } .bpsc-cf-privacy-link`;
	const infoIconSl = `${ sectionSl } .bpsc-cf-info-icon`;
	const infoLabelSl = `${ sectionSl } .bpsc-cf-info-label`;
	const infoValueSl = `${ sectionSl } .bpsc-cf-info-value, ${ sectionSl } .bpsc-cf-hours li`;
	const socialSl = `${ sectionSl } .bpsc-cf-link`;
	const labelSl = `${ sectionSl } .bpsc-cf-label`;
	const inputSl = `${ sectionSl } .bpsc-cf-input`;
	const btnSl = `${ sectionSl } .bpsc-cf-btn`;
	const statusSl = `${ sectionSl } .bpsc-cf-status`;

	const iconSize = infoItemStyle?.iconSize || '18px';
	const socialSize = socialStyle?.size || '40px';
	const inputHeight = inputStyle?.height || '50px';
	const borderWidth = inputStyle?.borderWidth || '1px';
	const isUnderline = 'underline' === inputStyle?.variant;
	const focus = inputStyle?.focusColor || '#D98E04';
	const panelWidth = Math.min( 70, Math.max( 25, Number( layout?.panelWidth ) || 40 ) );
	const isRight = 'right' === layout?.panelPosition;
	const stackQuery = 'mobile' === layout?.stackOn ? '(max-width: 640px)' : '(max-width: 1024px)';
	const columns = isRight ? `minmax(0, 1fr) minmax(0, ${ panelWidth }%)` : `minmax(0, ${ panelWidth }%) minmax(0, 1fr)`;

	const inputCSS = isUnderline
		? `
			background-color: transparent;
			color: ${ inputStyle?.color };
			border: 0;
			border-bottom: ${ borderWidth } solid ${ inputStyle?.borderColor };
			border-radius: 0;
			padding-left: 0;
			padding-right: 0;
			height: ${ inputHeight };
		`
		: `
			background-color: ${ inputStyle?.bg };
			color: ${ inputStyle?.color };
			border: ${ borderWidth } solid ${ inputStyle?.borderColor };
			border-radius: ${ inputStyle?.radius ?? 10 }px;
			height: ${ inputHeight };
		`;

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: `
				${ getTypoCSS( '', eyebrowStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', headingStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', textStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', formTitleStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', finePrintStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', infoItemStyle?.labelTypo )?.googleFontLink || '' }
				${ getTypoCSS( '', infoItemStyle?.valueTypo )?.googleFontLink || '' }
				${ getTypoCSS( '', labelStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', inputStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', buttonStyle?.typo )?.googleFontLink || '' }
				${ getTypoCSS( '', statusStyle?.typo )?.googleFontLink || '' }

				${ getTypoCSS( eyebrowSl, eyebrowStyle?.typo )?.styles || '' }
				${ getTypoCSS( headingSl, headingStyle?.typo )?.styles || '' }
				${ getTypoCSS( textSl, textStyle?.typo )?.styles || '' }
				${ getTypoCSS( formTitleSl, formTitleStyle?.typo )?.styles || '' }
				${ getTypoCSS( fineSl, finePrintStyle?.typo )?.styles || '' }
				${ getTypoCSS( infoLabelSl, infoItemStyle?.labelTypo )?.styles || '' }
				${ getTypoCSS( infoValueSl, infoItemStyle?.valueTypo )?.styles || '' }
				${ getTypoCSS( labelSl, labelStyle?.typo )?.styles || '' }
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

				${ wrapSl } {
					max-width: ${ contentMaxWidth?.desktop || '1140px' };
					margin: 0;
					margin-inline: auto;
					position: relative;
				}

				${ splitSl } { grid-template-columns: ${ columns }; }
				${ splitSl }.bpsc-cf-solo { grid-template-columns: minmax(0, 1fr); max-width: 640px; margin-inline: auto; }
				${ isRight ? `${ panelSl } { order: 2; }` : '' }

				${ cardSl } {
					background-color: ${ cardStyle?.bg };
					border: 1px solid ${ cardStyle?.borderColor };
					border-radius: ${ cardStyle?.radius ?? 20 }px;
					box-shadow: ${ getMultiShadowCSS( cardStyle?.shadow ) };
				}
				${ formColSl } { padding: ${ getBoxCSS( cardStyle?.padding?.desktop ) }; }

				${ panelSl } {
					background-color: ${ panelStyle?.bg };
					border: 1px solid ${ panelStyle?.borderColor };
					border-radius: ${ panelStyle?.radius ?? 0 }px;
					padding: ${ getBoxCSS( panelStyle?.padding?.desktop ) };
				}

				${ eyebrowSl }   { color: ${ eyebrowStyle?.color }; }
				${ headingSl }   { color: ${ headingStyle?.color }; }
				${ textSl }      { color: ${ textStyle?.color }; }
				${ formTitleSl } { color: ${ formTitleStyle?.color }; }
				${ fineSl }      { color: ${ finePrintStyle?.color }; }
				${ linkSl }      { color: ${ finePrintStyle?.linkColor }; }

				${ infoIconSl } {
					color: ${ infoItemStyle?.iconColor };
					background-color: ${ infoItemStyle?.iconBg };
					width: calc( ${ iconSize } * 2.2 );
					height: calc( ${ iconSize } * 2.2 );
				}
				${ infoIconSl } svg { width: ${ iconSize }; height: ${ iconSize }; }
				${ infoLabelSl } { color: ${ infoItemStyle?.labelColor }; }
				${ infoValueSl } { color: ${ infoItemStyle?.valueColor }; }

				${ socialSl } {
					color: ${ socialStyle?.color };
					background-color: ${ socialStyle?.bg };
					width: ${ socialSize };
					height: ${ socialSize };
				}
				${ socialSl } svg { width: calc( ${ socialSize } * 0.46 ); height: calc( ${ socialSize } * 0.46 ); }
				${ socialSl }:hover {
					color: ${ socialStyle?.hoverColor };
					background-color: ${ socialStyle?.hoverBg };
				}

				${ sectionSl } .bpsc-cf-fields { gap: ${ inputStyle?.gap || '18px' }; }
				${ labelSl } { color: ${ labelStyle?.color }; }

				${ inputSl } { ${ inputCSS } }
				${ sectionSl } .bpsc-cf-textarea { height: auto; min-height: calc( ${ inputHeight } * 2 ); padding-top: 12px; padding-bottom: 12px; }
				${ inputSl }::placeholder { color: ${ inputStyle?.placeholderColor }; opacity: 1; }
				${ sectionSl } select.bpsc-cf-is-empty { color: ${ inputStyle?.placeholderColor }; }
				${ sectionSl } select.bpsc-cf-input option:not([value=""]) { color: #1F2933; background: #FFFFFF; }
				${ inputSl }:focus {
					border-color: ${ focus };
					box-shadow: ${ isUnderline ? `0 1px 0 0 ${ focus }` : `0 0 0 3px color-mix( in srgb, ${ focus } 28%, transparent )` };
				}
				${ inputSl }[aria-invalid="true"] { border-color: ${ statusStyle?.error }; }
				${ sectionSl } .bpsc-cf-select-icon { color: ${ inputStyle?.placeholderColor }; }
				${ sectionSl } .bpsc-cf-consent input { accent-color: ${ focus }; }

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
				${ btnSl }:focus-visible { outline: 2px solid ${ focus }; outline-offset: 3px; }

				${ sectionSl } .bpsc-cf-error { color: ${ statusStyle?.error }; }
				${ statusSl }-success {
					color: ${ statusStyle?.success };
					background-color: ${ statusStyle?.successBg };
				}
				${ statusSl }-error { color: ${ statusStyle?.error }; }
				${ sectionSl } .bpsc-cf-again { color: ${ statusStyle?.success }; }

				${ sectionSl } .bpsc-cf-overlay { background-color: ${ imageStyle?.overlay || 'rgba(12,28,48,0.72)' }; }
				${ sectionSl } .bpsc-cf-glow {
					background: radial-gradient( circle, color-mix( in srgb, ${ focus } 34%, transparent ) 0%, transparent 65% );
				}

				@media ${ stackQuery } {
					${ splitSl } { grid-template-columns: minmax(0, 1fr); }
					${ panelSl } { order: 0; }
				}

				@media (min-width: 641px) and (max-width: 1024px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.tablet ) };
						margin: ${ getBoxCSS( sectionMargin?.tablet ) };
					}
					${ wrapSl } { max-width: ${ contentMaxWidth?.tablet || contentMaxWidth?.desktop || '100%' }; }
					${ formColSl } { padding: ${ getBoxCSS( cardStyle?.padding?.tablet ) }; }
					${ panelSl } { padding: ${ getBoxCSS( panelStyle?.padding?.tablet ) }; }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.tablet ) }; }
				}

				@media (max-width: 640px) {
					${ sectionSl } {
						padding: ${ getBoxCSS( sectionPadding?.mobile ) };
						margin: ${ getBoxCSS( sectionMargin?.mobile ) };
					}
					${ wrapSl } { max-width: ${ contentMaxWidth?.mobile || '100%' }; }
					${ formColSl } { padding: ${ getBoxCSS( cardStyle?.padding?.mobile ) }; }
					${ panelSl } { padding: ${ getBoxCSS( panelStyle?.padding?.mobile ) }; }
					${ btnSl } { padding: ${ getBoxCSS( buttonStyle?.padding?.mobile ) }; }
				}
			` } }
		/>
	);
};

export default Style;
