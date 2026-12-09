const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements } = attributes;

	const { isBadge, isTitle, isSubtitle } = elements || {};
	const {
		badgeText,
		title,
		subtitle,
		headerAlign,
	} = content || {};

	const align = headerAlign || 'center';

	return (
		<header className={ `bpsc-roi-header bpsc-roi-header--${ align }${ extraClass ? ' ' + extraClass : '' }` }>
			{ isBadge && badgeText && (
				<div className="bpsc-roi-badge-wrap">
					<span className="bpsc-roi-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-roi-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-roi-subtitle">{ subtitle }</p>
			) }
		</header>
	);
};

export default SectionHeader;
