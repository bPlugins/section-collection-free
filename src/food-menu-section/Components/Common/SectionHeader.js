import { __ } from '@wordpress/i18n';

const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements } = attributes;

	const {
		badgeText = __( 'Our Menu', 'section-collection' ),
		title     = __( 'What We Serve', 'section-collection' ),
		subtitle  = __( 'Fresh ingredients, crafted with love.', 'section-collection' ),
	} = content || {};

	const {
		isBadge    = true,
		isTitle    = true,
		isSubtitle = true,
	} = elements || {};

	return (
		<div className={ `bpsc-fm-header ${ extraClass }` }>
			{ isBadge && badgeText && (
				<div className="bpsc-fm-badge-wrap">
					<span className="bpsc-fm-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-fm-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-fm-subtitle">{ subtitle }</p>
			) }
		</div>
	);
};

export default SectionHeader;
