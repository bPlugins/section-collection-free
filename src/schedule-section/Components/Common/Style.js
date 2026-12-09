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
	const { section, layout, eventBox, datePill, eventStyle, header, button } =
		attributes;

	// Lesson 1: never style the outer block element, scope everything to .bpscSsSection
	const mainSl = `#${ id }`;
	const sectionSl = `${ mainSl } .bpscSsSection`;
	const wrapperSl = `${ sectionSl } .bpscSsWrapper`;
	const headerSl = `${ sectionSl } .bpscSsHeader`;
	const badgeSl = `${ headerSl } .bpscSsBadge`;
	const titleSl = `${ headerSl } .bpscSsTitle`;
	const descSl = `${ headerSl } .bpscSsDescription`;
	const gridSl = `${ sectionSl } .bpscSsGrid`;
	const eventSl = `${ sectionSl } .bpscSsEvent`;
	const datePillSl = `${ eventSl } .bpscSsDatePill`;
	const daySl = `${ datePillSl } .bpscSsDay`;
	const monthSl = `${ datePillSl } .bpscSsMonth`;
	const categorySl = `${ eventSl } .bpscSsCategory`;
	const featuredSl = `${ eventSl } .bpscSsFeatured`;
	const evTitleSl = `${ eventSl } .bpscSsEventTitle`;
	const timeSl = `${ eventSl } .bpscSsTime`;
	const locationSl = `${ eventSl } .bpscSsLocation`;
	const evDescSl = `${ eventSl } .bpscSsEventDescription`;
	const btnSl = `${ eventSl } .bpscSsEventButton`;

	const shadowCSS = ( val ) => {
		const s = getMultiShadowCSS( val );
		return s ? `box-shadow: ${ s };` : '';
	};

	// Typography
	const badgeTypo =
		( header?.badgeTypo && getTypoCSS( badgeSl, header.badgeTypo ) ) || {};
	const titleTypo =
		( header?.titleTypo && getTypoCSS( titleSl, header.titleTypo ) ) || {};
	const descTypo =
		( header?.descriptionTypo &&
			getTypoCSS( descSl, header.descriptionTypo ) ) ||
		{};
	const dayTypo =
		( datePill?.dayTypo && getTypoCSS( daySl, datePill.dayTypo ) ) || {};
	const monthTypo =
		( datePill?.monthTypo && getTypoCSS( monthSl, datePill.monthTypo ) ) ||
		{};
	const categoryTypo =
		( eventStyle?.categoryTypo &&
			getTypoCSS( categorySl, eventStyle.categoryTypo ) ) ||
		{};
	const evTitleTypo =
		( eventStyle?.titleTypo &&
			getTypoCSS( evTitleSl, eventStyle.titleTypo ) ) ||
		{};
	const timeTypo =
		( eventStyle?.timeTypo && getTypoCSS( timeSl, eventStyle.timeTypo ) ) ||
		{};
	const locationTypo =
		( eventStyle?.locationTypo &&
			getTypoCSS( locationSl, eventStyle.locationTypo ) ) ||
		{};
	const evDescTypo =
		( eventStyle?.descriptionTypo &&
			getTypoCSS( evDescSl, eventStyle.descriptionTypo ) ) ||
		{};
	const btnTypo = ( button?.typo && getTypoCSS( btnSl, button.typo ) ) || {};

	const googleFonts = [
		badgeTypo,
		titleTypo,
		descTypo,
		dayTypo,
		monthTypo,
		categoryTypo,
		evTitleTypo,
		timeTypo,
		locationTypo,
		evDescTypo,
		btnTypo,
	]
		.map( ( t ) => t.googleFontLink )
		.filter( Boolean )
		.join( '\n' );

	return (
		<style
			dangerouslySetInnerHTML={ {
				__html: safeIcon( `
				${ googleFonts }

				/* ===== Section (inner wrapper) ===== */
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

				/* ===== Header ===== */
				${ headerSl } {
					margin: ${ getBoxCSS( header?.margin?.desktop ) };
					${ isValidCSS( 'max-width', header?.maxWidth?.desktop ) }
				}
				${ badgeTypo.styles || '' }
				${ badgeSl } {
					${ isValidCSS( 'color', header?.badgeColor ) }
					${ isValidCSS( 'background', header?.badgeBg ) }
				}
				${ titleTypo.styles || '' }
				${ titleSl } { ${ isValidCSS( 'color', header?.titleColor ) } }
				${ descTypo.styles || '' }
				${ descSl } { ${ isValidCSS( 'color', header?.descriptionColor ) } }

				/* ===== Grid ===== */
				${ gridSl } {
					grid-template-columns: repeat(${ layout?.columns?.desktop || 3 }, 1fr);
					gap: ${ layout?.gap?.desktop || '24px' };
				}

				/* ===== Event Card ===== */
				${ eventSl } {
					${ getBackgroundCSS( eventBox?.bg ) }
					${ getBorderCSS( eventBox?.border ) }
					${ isValidCSS( 'border-radius', eventBox?.borderRadius ) }
					${ shadowCSS( eventBox?.shadow ) }
					padding: ${ getBoxCSS( eventBox?.padding?.desktop ) };
					--bpscSsTransition: ${ eventBox?.transitionDuration || '0.3s' };
					--bpscSsHoverLift: ${ eventBox?.hoverLift || '-4px' };
				}
				${ eventSl }:hover {
					${ getBackgroundCSS( eventBox?.hoverBg, true, true, false ) }
					${ isValidCSS( 'border-color', eventBox?.hoverBorderColor ) }
					${ shadowCSS( eventBox?.hoverShadow ) }
				}

				/* ===== Date Pill ===== */
				${ datePillSl } {
					${ isValidCSS( 'background', datePill?.bg ) }
					${ isValidCSS( 'color', datePill?.color ) }
					${ isValidCSS( 'border-radius', datePill?.borderRadius ) }
					padding: ${ getBoxCSS( datePill?.padding ) };
				}
				${ dayTypo.styles || '' }
				${ monthTypo.styles || '' }

				/* ===== Category + Featured ===== */
				${ categoryTypo.styles || '' }
				${ categorySl } {
					${ isValidCSS( 'color', eventStyle?.categoryColor ) }
					${ isValidCSS( 'background', eventStyle?.categoryBg ) }
				}
				${ featuredSl } {
					color: ${ eventBox?.featuredBadgeColor || '#ffffff' };
					background: ${ eventBox?.featuredBadgeBg || '#ef4444' };
				}

				/* ===== Title / Meta / Description ===== */
				${ evTitleTypo.styles || '' }
				${ evTitleSl } { ${ isValidCSS( 'color', eventStyle?.titleColor ) } }
				${ timeTypo.styles || '' }
				${ timeSl } { ${ isValidCSS( 'color', eventStyle?.timeColor ) } }
				${ locationTypo.styles || '' }
				${ locationSl } { ${ isValidCSS( 'color', eventStyle?.locationColor ) } }
				${ evDescTypo.styles || '' }
				${ evDescSl } { ${ isValidCSS( 'color', eventStyle?.descriptionColor ) } }

				/* ===== Button ===== */
				${ btnTypo.styles || '' }
				${ btnSl } {
					${ getColorsCSS( button?.colors ) }
					${ getBorderCSS( button?.border ) }
					${ isValidCSS( 'border-radius', button?.borderRadius ) }
					padding: ${ getBoxCSS( button?.padding ) };
					gap: ${ button?.iconGap || '8px' };
				}
				${ btnSl }:hover {
					${ getColorsCSS( button?.hoverColors ) }
					${ isValidCSS( 'border-color', button?.hoverBorderColor ) }
				}

				/* ===== Responsive: Tablet ===== */
				${ tabBreakpoint } {
					${ sectionSl } {
						padding: ${ getBoxCSS( section?.padding?.tablet ) };
						margin: ${ getBoxCSS( section?.margin?.tablet ) };
					}
					${ wrapperSl } { ${ isValidCSS( 'max-width', section?.maxWidth?.tablet ) } }
					${ headerSl } {
						margin: ${ getBoxCSS( header?.margin?.tablet ) };
						${ isValidCSS( 'max-width', header?.maxWidth?.tablet ) }
					}
					${ gridSl } {
						grid-template-columns: repeat(${ layout?.columns?.tablet || 2 }, 1fr);
						gap: ${ layout?.gap?.tablet || '20px' };
					}
					${ eventSl } {
						padding: ${ getBoxCSS( eventBox?.padding?.tablet ) };
					}
				}

				/* ===== Responsive: Mobile ===== */
				${ mobileBreakpoint } {
					${ sectionSl } {
						padding: ${ getBoxCSS( section?.padding?.mobile ) };
						margin: ${ getBoxCSS( section?.margin?.mobile ) };
					}
					${ wrapperSl } { ${ isValidCSS( 'max-width', section?.maxWidth?.mobile ) } }
					${ headerSl } {
						margin: ${ getBoxCSS( header?.margin?.mobile ) };
						${ isValidCSS( 'max-width', header?.maxWidth?.mobile ) }
					}
					${ gridSl } {
						grid-template-columns: repeat(${ layout?.columns?.mobile || 1 }, 1fr);
						gap: ${ layout?.gap?.mobile || '16px' };
					}
					${ eventSl } {
						padding: ${ getBoxCSS( eventBox?.padding?.mobile ) };
					}
				}
			` ),
			} }
		/>
	);
};

export default Style;
