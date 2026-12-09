import { __, sprintf } from '@wordpress/i18n';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { BButtonGroup, Notice } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

const scopeOptions = [
	{ label: __( 'This page only', 'section-collection' ), value: 'page' },
	{ label: __( 'Whole site', 'section-collection' ), value: 'site' },
];

/**
 * "Show on" — this page only, or the whole site (printed under the theme
 * header on every page, post, archive, search and 404 page that has no
 * Inner Page Banner of its own). See includes/Data/SiteBanner.php.
 */
const DisplaySettings = ( { attributes, setAttributes } ) => {
	const { display } = attributes;
	const scope = display?.scope || 'page';
	const update = ( field, value ) => setAttributes( { display: updateData( display, value, field ) } );

	const { postId, postType } = useSelect( ( select ) => {
		const editor = select( 'core/editor' );
		return { postId: editor?.getCurrentPostId?.(), postType: editor?.getCurrentPostType?.() };
	}, [] );

	const site = window.bpscIpbSite || {};
	const holder = site.banner;
	const isTemplate = [ 'wp_template', 'wp_template_part' ].includes( postType );

	return (
		<PanelBody className="bPlPanelBody" title={ __( 'Show On', 'section-collection' ) } initialOpen={ 'site' === scope }>
			<BButtonGroup
				label={ __( 'Show this banner on', 'section-collection' ) }
				value={ scope }
				options={ scopeOptions }
				onChange={ ( v ) => update( 'scope', v ) }
			/>

			{ 'page' === scope && (
				<Notice className="mt10" status="info">
					{ __( 'The banner appears only where you placed it.', 'section-collection' ) }
				</Notice>
			) }

			<ToggleControl
				className="mt10"
				label={ __( 'Hide the theme\'s page title', 'section-collection' ) }
				help={ __( 'Most themes print the page title again below the banner. This hides it on every page where the banner shows (live site only).', 'section-collection' ) }
				checked={ false !== display?.hideThemeTitle }
				onChange={ ( v ) => update( 'hideThemeTitle', v ) }
				__nextHasNoMarginBottom
			/>
			{ false !== display?.hideThemeTitle && (
				<TextControl
					className="mt10"
					label={ __( 'Theme title selector (optional)', 'section-collection' ) }
					help={ __( 'Leave empty: works with most themes. If your theme\'s title still shows, enter its CSS class here, for example .page-title-bar', 'section-collection' ) }
					value={ display?.themeTitleSelector || '' }
					placeholder={ site.titleSelector ? site.titleSelector.split( ',' ).slice( 0, 3 ).join( ',' ) + ', …' : '' }
					onChange={ ( v ) => update( 'themeTitleSelector', v ) }
				/>
			) }

			{ 'site' === scope && (
				<>
					{ isTemplate ? (
						<Notice className="mt10" status="warning">
							{ __( 'Whole site works from a page or post. In a template the banner already shows on every page that uses the template.', 'section-collection' ) }
						</Notice>
					) : (
						<Notice className="mt10" status="info">
							{ __( 'After you publish or update this page, the banner appears under your site header on every page, post, category, search and 404 page. Pages that have their own Inner Page Banner keep their own one. Edit it here at any time.', 'section-collection' ) }
						</Notice>
					) }

					{ false === site.canSet && (
						<Notice className="mt10" status="warning">
							{ __( 'Only administrators (users who can change the site design) can set a whole-site banner. Saving keeps it on this page only.', 'section-collection' ) }
						</Notice>
					) }

					{ ( ( attributes.elements?.isEyebrow && attributes.content?.eyebrow ) || ( attributes.elements?.isDescription && 'excerpt' !== attributes.content?.descriptionSource && attributes.content?.description ) ) && (
						<Notice className="mt10" status="warning">
							{ __( 'The eyebrow and description text repeat on every page. Turn them off, or set Description source to "Excerpt" so each page shows its own text.', 'section-collection' ) }
						</Notice>
					) }

					{ holder && holder.id && holder.id !== postId && (
						<Notice className="mt10" status="warning">
							{ sprintf(
								/* translators: %s: title of the page that holds the current whole-site banner. */
								__( 'The current whole-site banner comes from "%s". Saving this page replaces it (only one whole-site banner is used).', 'section-collection' ),
								holder.title || `#${ holder.id }`
							) }
						</Notice>
					) }

					<ToggleControl
						className="mt10"
						label={ __( 'Also show on home page', 'section-collection' ) }
						checked={ !! display?.showOnFront }
						onChange={ ( v ) => update( 'showOnFront', v ) }
						__nextHasNoMarginBottom
					/>

					<TextControl
						className="mt10"
						label={ __( 'Theme header selector (classic themes)', 'section-collection' ) }
						help={ __( 'The banner is placed right after this element. Block themes place it after the Header template part automatically.', 'section-collection' ) }
						value={ display?.headerSelector || '' }
						placeholder={ site.headerSelector || '#masthead, .site-header' }
						onChange={ ( v ) => update( 'headerSelector', v ) }
					/>
				</>
			) }
		</PanelBody>
	);
};

export default DisplaySettings;
