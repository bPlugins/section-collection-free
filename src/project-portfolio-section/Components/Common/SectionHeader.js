const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements } = attributes;

	const badge    = content?.badgeText || '';
	const title    = content?.title     || '';
	const subtitle = content?.subtitle  || '';

	const showBadge    = elements?.isBadge    !== false;
	const showTitle    = elements?.isTitle    !== false;
	const showSubtitle = elements?.isSubtitle !== false;

	if ( ! showBadge && ! showTitle && ! showSubtitle ) {
		return null;
	}

	return (
		<header className={ `bpsc-pp-header ${ extraClass }` }>
			{ showBadge && badge && (
				<div className="bpsc-pp-badge-wrap">
					<span className="bpsc-pp-badge">{ badge }</span>
				</div>
			) }
			{ showTitle && title && (
				<h2 className="bpsc-pp-title">{ title }</h2>
			) }
			{ showSubtitle && subtitle && (
				<p className="bpsc-pp-subtitle">{ subtitle }</p>
			) }
		</header>
	);
};

export default SectionHeader;
