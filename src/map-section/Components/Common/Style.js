import {
	getBackgroundCSS,
	getBorderCSS,
	getBoxCSS,
	getColorsCSS,
	getMultiShadowCSS,
	getTypoCSS,
	isValidCSS,
} from '../../../../../bpl-tools/utils/getCSS';
import {
	tabBreakpoint,
	mobileBreakpoint,
} from '../../../../../bpl-tools/utils/data';
import { safeIcon } from '../../../utils/security';
import { cssAttributes } from "../../../utils/cssSafe";

const Style = ( { attributes: rawAttributes, id } ) => {
  // Build CSS only from cleaned values (see src/utils/cssSafe.js).
  const attributes = cssAttributes(rawAttributes);
	const {
		section,
		layout,
		contentBox,
		mapBox,
		header,
		contactStyle,
		button,
		map,
	} = attributes;

	// IMPORTANT: We DO NOT style #${id} (the block wrapper). All styling goes on the
	// inner .bpscMsSection element so theme paddings/margins applied to .wp-block-* / .alignfull
	// don't conflict and the block can truly span full-width.
	const mainSl = `#${ id }`;
	const sectionSl = `${ mainSl } .bpscMsSection`;
	const wrapperSl = `${ sectionSl } .bpscMsWrapper`;
	const innerSl = `${ sectionSl } .bpscMsInner`;
	const contentSl = `${ sectionSl } .bpscMsContent`;
	const mapSl = `${ sectionSl } .bpscMsMap`;
	const mapElSl = `${ sectionSl } .bpscMsMapEl`;
	const badgeSl = `${ sectionSl } .bpscMsBadge`;
	const titleSl = `${ sectionSl } .bpscMsTitle`;
	const descSl = `${ sectionSl } .bpscMsDescription`;
	const contactsSl = `${ sectionSl } .bpscMsContacts`;
	const contactItemSl = `${ sectionSl } .bpscMsContactItem`;
	const contactIconSl = `${ contactItemSl } .bpscMsContactIcon`;
	const contactIconSvgSl = `${ contactIconSl } svg`;
	const contactLabelSl = `${ contactItemSl } .bpscMsContactLabel`;
	const contactValueSl = `${ contactItemSl } .bpscMsContactValue`;
	const btnSl = `${ sectionSl } .bpscMsButton`;
	const btnIconSvgSl = `${ btnSl } .bpscMsButtonIcon svg`;

	const shadowCSS = ( val ) => {
		const s = getMultiShadowCSS( val );
		return s ? `box-shadow: ${ s };` : '';
	};

	const badgeTypo =
		( header?.badgeTypo && getTypoCSS( badgeSl, header.badgeTypo ) ) || {};
	const titleTypo =
		( header?.titleTypo && getTypoCSS( titleSl, header.titleTypo ) ) || {};
	const descTypo =
		( header?.descriptionTypo &&
			getTypoCSS( descSl, header.descriptionTypo ) ) ||
		{};
	const contactLabelTypo =
		( contactStyle?.labelTypo &&
			getTypoCSS( contactLabelSl, contactStyle.labelTypo ) ) ||
		{};
	const contactValueTypo =
		( contactStyle?.valueTypo &&
			getTypoCSS( contactValueSl, contactStyle.valueTypo ) ) ||
		{};
	const btnTypo = ( button?.typo && getTypoCSS( btnSl, button.typo ) ) || {};

	const googleFonts = [
		badgeTypo.googleFontLink,
		titleTypo.googleFontLink,
		descTypo.googleFontLink,
		contactLabelTypo.googleFontLink,
		contactValueTypo.googleFontLink,
		btnTypo.googleFontLink,
	]
		.filter( Boolean )
		.join( '\n' );

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: safeIcon( `
				${ googleFonts }

				/* ===== Section (inner wrapper, not the block element) ===== */
				${ sectionSl } {
					${ getBackgroundCSS( section?.bg ) }
					padding: ${ getBoxCSS( section?.padding?.desktop ) };
					margin: ${ getBoxCSS( section?.margin?.desktop ) };
					box-sizing: border-box;
					width: 100%;
				}
				${ wrapperSl } {
					${ isValidCSS( 'max-width', section?.maxWidth?.desktop ) }
					margin-left: auto;
					margin-right: auto;
					width: 100%;
				}

				/* ===== Inner Layout ===== */
				${ innerSl } {
					gap: ${ layout?.gap?.desktop || '32px' };
					min-width: 0;
				}
				${ contentSl } {
					${ isValidCSS( 'flex-basis', layout?.contentWidth?.desktop ) }
					flex-grow: 0;
					flex-shrink: 1;
					min-width: 0;
				}
				${ layout?.mode === 'overlay' ? `
				/* Overlay card is absolutely positioned: flex-basis has no effect, so Content Width sets its width */
				${ contentSl } {
					${ isValidCSS( 'width', layout?.contentWidth?.desktop ) }
					max-width: calc( 100% - 48px );
				}` : '' }
				${ mapSl } {
					${ isValidCSS( 'flex-basis', layout?.mapWidth?.desktop ) }
					flex-grow: 0;
					flex-shrink: 1;
					min-width: 0;
					min-height: ${ map?.height?.desktop || '480px' };
					${ getBorderCSS( mapBox?.border ) }
					${ isValidCSS( 'border-radius', mapBox?.borderRadius ) }
					${ shadowCSS( mapBox?.shadow ) }
				}
				${ mapElSl } {
					${ isValidCSS( 'border-radius', mapBox?.borderRadius ) }
				}

				/* ===== Content Box ===== */
				${ contentSl } {
					${ getBackgroundCSS( contentBox?.bg ) }
					${ getBorderCSS( contentBox?.border ) }
					${ isValidCSS( 'border-radius', contentBox?.borderRadius ) }
					${ shadowCSS( contentBox?.shadow ) }
					padding: ${ getBoxCSS( contentBox?.padding?.desktop ) };
				}

				/* ===== Badge ===== */
				${ badgeTypo.styles || '' }
				${ badgeSl } {
					${ isValidCSS( 'color', header?.badgeColor ) }
					${ isValidCSS( 'background', header?.badgeBg ) }
				}

				/* ===== Title / Description ===== */
				${ titleTypo.styles || '' }
				${ titleSl } {
					${ isValidCSS( 'color', header?.titleColor ) }
				}
				${ descTypo.styles || '' }
				${ descSl } {
					${ isValidCSS( 'color', header?.descriptionColor ) }
				}
				${ sectionSl } .bpscMsHeader {
					margin: ${ getBoxCSS( header?.margin ) };
				}

				/* ===== Contacts ===== */
				${ contactsSl } {
					gap: ${ contactStyle?.itemGap?.desktop || '20px' };
					margin: ${ getBoxCSS( contactStyle?.margin ) };
				}
				${ contactIconSl } {
					${ isValidCSS( 'color', contactStyle?.iconColor ) }
					${ isValidCSS( 'background', contactStyle?.iconBg ) }
					${ isValidCSS( 'width', contactStyle?.iconBoxSize ) }
					${ isValidCSS( 'height', contactStyle?.iconBoxSize ) }
					${ isValidCSS( 'border-radius', contactStyle?.iconRadius ) }
				}
				${ contactIconSvgSl } {
					${ isValidCSS( 'width', contactStyle?.iconSize ) }
					${ isValidCSS( 'height', contactStyle?.iconSize ) }
					display: block;
				}
				${ contactLabelTypo.styles || '' }
				${ contactLabelSl } {
					${ isValidCSS( 'color', contactStyle?.labelColor ) }
				}
				${ contactValueTypo.styles || '' }
				${ contactValueSl } {
					${ isValidCSS( 'color', contactStyle?.valueColor ) }
				}

				/* ===== Button ===== */
				${ btnTypo.styles || '' }
				${ btnSl } {
					${ getColorsCSS( button?.colors ) }
					${ getBorderCSS( button?.border ) }
					${ isValidCSS( 'border-radius', button?.borderRadius ) }
					padding: ${ getBoxCSS( button?.padding ) };
					${ shadowCSS( button?.shadow ) }
					gap: ${ button?.iconGap || '8px' };
				}
				${ btnSl }:hover {
					${ getColorsCSS( button?.hoverColors ) }
					${ isValidCSS( 'border-color', button?.hoverBorderColor ) }
					${ shadowCSS( button?.hoverShadow ) }
				}
				${ btnIconSvgSl } {
					width: 1em;
					height: 1em;
					display: block;
				}

				/* ===== Responsive: Tablet ===== */
				${ tabBreakpoint } {
					${ sectionSl } {
						padding: ${ getBoxCSS( section?.padding?.tablet ) };
						margin: ${ getBoxCSS( section?.margin?.tablet ) };
					}
					${ wrapperSl } {
						${ isValidCSS( 'max-width', section?.maxWidth?.tablet ) }
					}
					${ innerSl } {
						flex-direction: column !important;
						gap: ${ layout?.gap?.tablet || '24px' };
					}
					${ contentSl } {
						width: 100%;
						flex-basis: 100%;
						padding: ${ getBoxCSS( contentBox?.padding?.tablet ) };
					}
					${ mapSl } {
						width: 100%;
						flex-basis: 100%;
						height: ${ map?.height?.tablet || '420px' };
					}
					${ contactsSl } {
						gap: ${ contactStyle?.itemGap?.tablet || '16px' };
					}
				}

				/* ===== Responsive: Mobile ===== */
				${ mobileBreakpoint } {
					${ sectionSl } {
						padding: ${ getBoxCSS( section?.padding?.mobile ) };
						margin: ${ getBoxCSS( section?.margin?.mobile ) };
					}
					${ wrapperSl } {
						${ isValidCSS( 'max-width', section?.maxWidth?.mobile ) }
					}
					${ innerSl } {
						gap: ${ layout?.gap?.mobile || '20px' };
					}
					${ contentSl } {
						padding: ${ getBoxCSS( contentBox?.padding?.mobile ) };
					}
					${ mapSl } {
						height: ${ map?.height?.mobile || '360px' };
					}
					${ contactsSl } {
						gap: ${ contactStyle?.itemGap?.mobile || '16px' };
					}
				}
			` ),
			} }
		/>
	);
};

export default Style;
