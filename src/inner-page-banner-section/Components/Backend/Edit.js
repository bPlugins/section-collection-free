import { useBlockProps, RichText } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';
import Settings from './Settings/Settings';
import Banner from '../Common/Banner';
import { sampleUrl } from '../../utils/functions';
import { useBannerTrail, useEditedTitle, useFeaturedUrl } from '../../utils/breadcrumbs';
import { getEditorDevice } from '../../../utils/editorDevice';

/**
 * Editor preview. The front end is rendered by PHP (render.php); here the same
 * markup is built in React from the editor stores (core/editor + core-data), so
 * the title and breadcrumb follow the post being edited without ServerSideRender.
 */
const Edit = ( props ) => {
	const { attributes, setAttributes, device } = props;
	const { content, background, breadcrumb } = attributes;

	const { items, isLive } = useBannerTrail( breadcrumb );
	const editedTitle = useEditedTitle();
	const featuredUrl = useFeaturedUrl( !! background?.useFeatured );

	// Featured image (when "use featured image" is on and the post has one) > custom upload > bundled sample — same order as render.php.
	const imageUrl = ( background?.useFeatured && featuredUrl ) || background?.image?.url || sampleUrl( background?.sample );

	const updateContent = ( field, value ) => setAttributes( { content: { ...content, [ field ]: value } } );
	const isCustomTitle = 'custom' === content?.titleSource;

	// The breadcrumb always names the real page (as on the front end), even with a custom title.
	const trail = items;

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Banner
					attributes={ attributes }
					imageUrl={ imageUrl }
					trail={ trail }
					renderEyebrow={ () => (
						<RichText
							tagName="p"
							className="bpsc-ipb-eyebrow"
							value={ content?.eyebrow }
							onChange={ ( v ) => updateContent( 'eyebrow', v ) }
							placeholder={ __( 'Eyebrow text…', 'section-collection' ) }
							allowedFormats={ [] }
						/>
					) }
					renderTitle={ ( Tag ) =>
						isCustomTitle ? (
							<RichText
								tagName={ Tag }
								className="bpsc-ipb-title"
								value={ content?.customTitle }
								onChange={ ( v ) => updateContent( 'customTitle', v ) }
								placeholder={ __( 'Page title…', 'section-collection' ) }
								allowedFormats={ [] }
							/>
						) : (
							<Tag className="bpsc-ipb-title">{ editedTitle || __( 'Page Title', 'section-collection' ) }</Tag>
						)
					}
					renderDescription={ () =>
						'excerpt' === content?.descriptionSource ? (
							<p className="bpsc-ipb-desc">{ __( 'The page excerpt appears here on your site.', 'section-collection' ) }</p>
						) : (
							<RichText
								tagName="p"
								className="bpsc-ipb-desc"
								value={ content?.description }
								onChange={ ( v ) => updateContent( 'description', v ) }
								placeholder={ __( 'Add a short description…', 'section-collection' ) }
								allowedFormats={ [ 'core/bold', 'core/italic', 'core/link' ] }
							/>
						)
					}
					note={
						/* Only when the preview is NOT what visitors will see (template / no post); a normal page preview is exact. */
						( ! isCustomTitle && null === editedTitle ) || ! isLive ? (
							<p className="bpsc-ipb-editor-note">
								{ ! isCustomTitle && null === editedTitle
									? __( 'Dynamic title: shows the page title on your site.', 'section-collection' )
									: __( 'Sample breadcrumb: the real trail is built on your site.', 'section-collection' ) }
							</p>
						) : null
					}
				/>
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
