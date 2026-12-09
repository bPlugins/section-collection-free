import { __ } from '@wordpress/i18n';
import { dietaryFullLabel } from '../../utils/functions';

/**
 * Renders a compact dietary legend showing what each abbreviation means.
 * Only shows abbreviations that actually appear in the current menu items.
 */
const DietaryLegend = ( { menuItems = [], accentColor = '#f59e0b' } ) => {
	// Collect unique badges used across all items
	const usedBadges = new Set();
	menuItems.forEach( ( item ) => {
		( item.dietaryBadges || [] ).forEach( ( b ) => usedBadges.add( b ) );
	} );

	if ( usedBadges.size === 0 ) return null;

	return (
		<div className="bpsc-fm-dietary-legend" aria-label={ __( 'Dietary key', 'section-collection' ) }>
			<span className="bpsc-fm-dietary-legend-label">
				{ __( 'KEY:', 'section-collection' ) }
			</span>
			<ul className="bpsc-fm-dietary-legend-list">
				{ [ ...usedBadges ].map( ( code ) => (
					<li key={ code } className="bpsc-fm-dietary-legend-item">
						<abbr
							title={ dietaryFullLabel[ code ] || code }
							className="bpsc-fm-dietary-abbr"
							style={ {
								borderColor: `color-mix(in srgb, ${ accentColor } 30%, transparent)`,
								color: accentColor,
								backgroundColor: `color-mix(in srgb, ${ accentColor } 10%, transparent)`,
							} }
						>
							{ code }
						</abbr>
						<span className="bpsc-fm-dietary-legend-text">
							{ dietaryFullLabel[ code ] || code }
						</span>
					</li>
				) ) }
			</ul>
		</div>
	);
};

export default DietaryLegend;
