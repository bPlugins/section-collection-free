import { __ } from '@wordpress/i18n';
import { dietaryFullLabel } from '../../utils/functions';

/**
 * Renders a strip of dietary badge abbreviations.
 * Each abbreviation is wrapped in <abbr title="Full label"> for accessibility.
 * Screen readers will announce the full label; visual display shows the abbreviation.
 */
const DietaryBadges = ( { badges = [], accentColor = '#f59e0b' } ) => {
	if ( ! badges || badges.length === 0 ) return null;

	return (
		<ul className="bpsc-fm-dietary-badges" aria-label={ __( 'Dietary information', 'section-collection' ) }>
			{ badges.map( ( code ) => (
				<li key={ code } className="bpsc-fm-dietary-badge">
					<abbr
						title={ dietaryFullLabel[ code ] || code }
						className="bpsc-fm-dietary-abbr"
						style={ {
							borderColor: `color-mix(in srgb, ${ accentColor } 30%, transparent)`,
							backgroundColor: `color-mix(in srgb, ${ accentColor } 10%, transparent)`,
						} }
					>
						{ code }
					</abbr>
				</li>
			) ) }
		</ul>
	);
};

export default DietaryBadges;
