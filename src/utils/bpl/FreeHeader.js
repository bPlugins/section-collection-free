/**
 * Copy of bpl-tools v2.3.1 Admin/Header/Free.js (bpl-tools is never edited). The only change:
 * the "Upgrade Pro" button shows a star instead of a padlock, because nothing in this plugin is
 * locked (Section Collection Pro is a separate plugin).
 */
import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';

// Same box (11 x 13) and line style as the bpl-tools icon, so the button keeps its size.
const starIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 11 13' stroke='currentColor' strokeLinecap='round' strokeLinejoin='round'>
	<path d='M5.5 1.7L6.85 4.75L10.1 5.1L7.65 7.3L8.35 10.6L5.5 8.9L2.65 10.6L3.35 7.3L0.9 5.1L4.15 4.75Z' />
</svg>;

const FreeHeader = ( props ) => <HeaderBase { ...props } buttons={ <>
	{ props.displayOurPlugins && <a className='linkButton' href='#our-plugins'>{ __( 'Our Plugins', 'section-collection' ) }</a> }

	<Button className='upgrade' href='#pricing'>
		{ starIcon }
		{ __( 'Upgrade Pro', 'section-collection' ) }
	</Button>
</> } />;

export default FreeHeader;
