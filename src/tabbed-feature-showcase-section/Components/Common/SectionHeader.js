import { __ } from '@wordpress/i18n';

const SectionHeader = ( { attributes, extraClass = '' } ) => {
	const { content, elements } = attributes;

	const {
		badgeText = __( 'Features', 'section-collection' ),
		title = __( 'Everything you need, in one place', 'section-collection' ),
		subtitle = __( 'Switch between features to see how it all fits together.', 'section-collection' ),
	} = content || {};

	const {
		isBadge = true,
		isTitle = true,
		isSubtitle = true,
	} = elements || {};

	return (
		<div className={ `bpsc-tfs-header ${ extraClass }` }>
			{ isBadge && badgeText && (
				<div className="bpsc-tfs-badge-wrap">
					<span className="bpsc-tfs-badge">{ badgeText }</span>
				</div>
			) }
			{ isTitle && title && (
				<h2 className="bpsc-tfs-title">{ title }</h2>
			) }
			{ isSubtitle && subtitle && (
				<p className="bpsc-tfs-subtitle">{ subtitle }</p>
			) }
		</div>
	);
};

export default SectionHeader;
