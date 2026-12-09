// CategoryFilterPills — renders filter pill buttons.
// Each pill is a <button> with aria-pressed. Group has role="group" + aria-label.
import { __ } from '@wordpress/i18n';
import { deriveCategories } from '../../utils/functions';

const CategoryFilterPills = ( { projects, activeCategory, onSelect, allLabel, accent, filterPillStyle } ) => {
	const categories = deriveCategories( projects );

	if ( ! categories.length ) return null;

	const pillBg           = filterPillStyle?.bg           || '#f3f4f6';
	const pillColor        = filterPillStyle?.color        || '#374151';
	const pillActiveBg     = filterPillStyle?.activeBg     || ( accent || '#6366f1' );
	const pillActiveColor  = filterPillStyle?.activeColor  || '#ffffff';

	const getStyle = ( isActive ) =>
		isActive
			? { backgroundColor: pillActiveBg, color: pillActiveColor, borderColor: pillActiveBg }
			: { backgroundColor: pillBg, color: pillColor };

	return (
		<div
			className="bpsc-pp-filter-row"
			role="group"
			aria-label={ __( 'Filter by category', 'section-collection' ) }
		>
			<button
				type="button"
				className="bpsc-pp-filter-btn"
				aria-pressed={ activeCategory === 'all' }
				onClick={ () => onSelect( 'all' ) }
				style={ getStyle( activeCategory === 'all' ) }
			>
				{ allLabel || __( 'All', 'section-collection' ) }
			</button>
			{ categories.map( ( cat ) => (
				<button
					key={ cat }
					type="button"
					className="bpsc-pp-filter-btn"
					aria-pressed={ activeCategory === cat }
					onClick={ () => onSelect( cat ) }
					style={ getStyle( activeCategory === cat ) }
				>
					{ cat }
				</button>
			) ) }
		</div>
	);
};

export default CategoryFilterPills;
