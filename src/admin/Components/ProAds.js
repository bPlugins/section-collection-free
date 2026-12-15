import { __, sprintf } from '@wordpress/i18n';

import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../bpl-tools/Admin/utils/icons';

import '../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';

/**
 * "What Pro adds" card on the Welcome page.
 *
 * Copy of the bpl-tools ProAds card (bpl-tools is never edited). Only the heading differs: the free
 * plugin is complete on its own, so it says what Pro adds instead of "Unlock Everything" (WP.org TRL-4).
 *
 * @param {object}   props
 * @param {string}   props.name
 * @param {object}   props.media       - {proThumbnail}
 * @param {string[]} props.proFeatures
 */
const ProAds = ( props ) => {
	const { name, media, proFeatures } = props;
	const { proThumbnail } = media || {};

	return <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
		<div className='content'>
			<h3>{ sprintf(
				/* translators: %s: Plugin name. */
				__( 'What %s Pro adds', 'section-collection' ),
				name
			) }</h3>

			{ proFeatures?.length > 0 && <ul>
				{ proFeatures.map( ( f, i ) => <li key={ i }>
					<span>{ checkIcon }</span>
					{ f }
				</li> ) }
			</ul> }

			<Button href='#pricing'>{ __( 'View Pricing Plan', 'section-collection' ) }</Button>
		</div>

		{ proThumbnail && <figure>
			<img src={ proThumbnail } alt={ sprintf(
				/* translators: %s: Plugin name. */
				__( '%s Pro features', 'section-collection' ),
				name
			) } />
		</figure> }
	</div>;
};

export default ProAds;
