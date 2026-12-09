import { __ } from '@wordpress/i18n';

const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements } = attributes;

	const {
		badgeText = __( 'In The Press', 'section-collection' ),
		title     = __( 'As Featured In', 'section-collection' ),
		subtitle  = __( 'Trusted by journalists and analysts at the world\'s leading publications.', 'section-collection' ),
	} = content || {};

	const {
		isBadge    = true,
		isTitle    = true,
		isSubtitle = true,
	} = elements || {};

	return (
		<div className={ `bpsc-pm-header ${ extraClass }` }>
			{ isBadge && badgeText && (
				<div className="bpsc-pm-badge-wrap">
					<span className="bpsc-pm-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-pm-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-pm-subtitle">{ subtitle }</p>
			) }
		</div>
	);
};

export default SectionHeader;
