// LogoDisplay — renders a publication logo image with text-initial fallback.
// Used across all five style variants.

const LogoDisplay = ( { item, extraClass = '', accentColor = '#6366f1', isGrayscale = true } ) => {
	const logoUrl = item?.logo?.url || '';
	const alt     = item?.logoAlt || item?.publicationName || '';
	const initial = item?.publicationName?.charAt( 0 )?.toUpperCase() || '?';

	if ( logoUrl ) {
		return (
			<img
				src={ logoUrl }
				alt={ alt }
				className={ `bpsc-pm-logo-img ${ isGrayscale ? 'bpsc-pm-logo-img--grayscale' : '' } ${ extraClass }`.trim() }
			/>
		);
	}

	// Text-initial fallback — shows the first letter of the publication name.
	return (
		<div
			className={ `bpsc-pm-logo-initial ${ extraClass }`.trim() }
			aria-label={ alt }
			style={ { backgroundColor: `color-mix(in srgb, ${ accentColor } 12%, #ffffff)`, color: accentColor } }
		>
			{ initial }
		</div>
	);
};

export default LogoDisplay;
