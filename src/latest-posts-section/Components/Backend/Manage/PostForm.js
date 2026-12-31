import { adminUrl } from '../../../../utils/adminUrl';
import { useState } from '@wordpress/element';
import { TextControl, TextareaControl, SelectControl, Button, Notice, Spinner } from '@wordpress/components';
import { MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import { __ } from '@wordpress/i18n';
import { BButtonGroup } from '../../../../../../bpl-tools/Components';
import { useCategories, usePostActions, textToBlocks } from '../../../utils/manage';

const statusOptions = [
	{ label: __( 'Publish', 'section-collection' ), value: 'publish' },
	{ label: __( 'Draft', 'section-collection' ), value: 'draft' },
];

/** Featured image picker: thumbnail preview + choose / replace / remove. */
const ImageField = ( { mediaId, previewUrl, onChange } ) => {
	const media = useSelect( ( select ) => ( mediaId ? select( coreStore ).getMedia( mediaId, { context: 'view' } ) : null ), [ mediaId ] );
	const src = media?.media_details?.sizes?.medium?.source_url || media?.source_url || previewUrl;

	return (
		<div className="bpsc-lp-mf-image">
			<p className="bpsc-lp-mf-label">{ __( 'Featured image', 'section-collection' ) }</p>
			{ mediaId > 0 && src && <img src={ src } alt="" /> }
			<MediaUploadCheck>
				<MediaUpload
					allowedTypes={ [ 'image' ] }
					value={ mediaId || undefined }
					onSelect={ ( m ) => onChange( m.id, m.sizes?.medium?.url || m.url ) }
					render={ ( { open } ) => (
						<div className="bpsc-lp-mf-row">
							<Button variant="secondary" size="compact" onClick={ open }>
								{ mediaId ? __( 'Replace image', 'section-collection' ) : __( 'Choose image', 'section-collection' ) }
							</Button>
							{ mediaId > 0 && (
								<Button variant="tertiary" size="compact" isDestructive onClick={ () => onChange( 0, '' ) }>
									{ __( 'Remove', 'section-collection' ) }
								</Button>
							) }
						</div>
					) }
				/>
			</MediaUploadCheck>
		</div>
	);
};

/**
 * The post form, shared by the popup (create / quick edit from a card) and the
 * Manage Posts sidebar panel (ItemsPanel). Create asks for the post text; edit
 * changes the excerpt, since the full content belongs in the post editor.
 *
 * @param {Object}   props
 * @param {Object}   [props.post]   Normalised post from usePosts(); omitted = create.
 * @param {Function} [props.onDone] Called after a successful save.
 * @param {Function} [props.onCancel] Shows a Cancel button (popup only).
 * @param {boolean}  [props.compact] Sidebar layout.
 */
const PostForm = ( { post, onDone, onCancel, compact = false } ) => {
	const isNew = ! post;
	const raw = post?.raw || {};
	const categories = useCategories();
	const { savePost, errorText } = usePostActions();

	const [ title, setTitle ] = useState( isNew ? '' : raw.title ?? post.title );
	const [ text, setText ] = useState( isNew ? '' : raw.excerpt ?? '' );
	const [ category, setCategory ] = useState( isNew ? 0 : ( raw.categories || [] )[ 0 ] || 0 );
	const [ media, setMedia ] = useState( { id: isNew ? 0 : raw.featuredMedia || 0, url: isNew ? '' : post.img } );
	const [ status, setStatus ] = useState( isNew ? 'publish' : raw.status || 'publish' );
	const [ busy, setBusy ] = useState( false );
	const [ error, setError ] = useState( '' );

	const submit = async ( e ) => {
		e.preventDefault();
		if ( ! title.trim() ) {
			setError( __( 'Please add a title.', 'section-collection' ) );
			return;
		}
		setBusy( true );
		setError( '' );
		const data = { title: title.trim(), status, featured_media: media.id || 0 };
		if ( category ) {
			data.categories = [ Number( category ) ];
		}
		if ( isNew ) {
			data.content = textToBlocks( text );
		} else {
			data.id = post.id;
			data.excerpt = text;
		}
		try {
			await savePost( data );
			setBusy( false );
			onDone?.();
		} catch ( err ) {
			setError( errorText( err ) );
			setBusy( false );
		}
	};

	const catOptions = [
		{ label: isNew ? __( 'Default category', 'section-collection' ) : __( 'Keep current', 'section-collection' ), value: 0 },
		...categories.map( ( c ) => ( { label: c.name, value: c.id } ) ),
	];

	let submitLabel = __( 'Save changes', 'section-collection' );
	if ( isNew ) {
		submitLabel = 'publish' === status ? __( 'Publish post', 'section-collection' ) : __( 'Save draft', 'section-collection' );
	}

	return (
		<form className={ `bpsc-lp-form${ compact ? ' bpsc-lp-form-compact' : '' }` } onSubmit={ submit }>
			{ error && (
				<Notice status="error" isDismissible={ false }>
					{ error }
				</Notice>
			) }
			<TextControl label={ __( 'Title', 'section-collection' ) } value={ title } onChange={ setTitle } required />
			{ isNew ? (
				<TextareaControl
					label={ __( 'Post text', 'section-collection' ) }
					help={ __( 'Leave an empty line between paragraphs. You can add images and more blocks later in the post editor.', 'section-collection' ) }
					value={ text }
					onChange={ setText }
					rows={ 7 }
				/>
			) : (
				<TextareaControl
					label={ __( 'Excerpt', 'section-collection' ) }
					help={ __( 'The short text on the card. Empty = the start of the post text.', 'section-collection' ) }
					value={ text }
					onChange={ setText }
					rows={ compact ? 3 : 4 }
				/>
			) }
			<SelectControl label={ __( 'Category', 'section-collection' ) } value={ category } options={ catOptions } onChange={ ( v ) => setCategory( Number( v ) ) } />
			<ImageField mediaId={ media.id } previewUrl={ media.url } onChange={ ( id, url ) => setMedia( { id, url } ) } />
			<BButtonGroup label={ __( 'Status', 'section-collection' ) } value={ status } options={ statusOptions } onChange={ setStatus } />
			{ 'draft' === status && <p className="bpsc-lp-mf-help">{ __( 'Drafts are not shown in the section or on your site.', 'section-collection' ) }</p> }

			<div className="bpsc-lp-mf-actions">
				{ ! isNew && (
					<Button variant="link" href={ adminUrl( `post.php?post=${ post.id }&action=edit` ) } target="_blank" rel="noopener noreferrer">
						{ compact ? __( 'Full editor', 'section-collection' ) : __( 'Open in the post editor', 'section-collection' ) }
					</Button>
				) }
				<span className="bpsc-lp-mf-spacer" />
				{ onCancel && (
					<Button variant="tertiary" onClick={ onCancel } disabled={ busy }>
						{ __( 'Cancel', 'section-collection' ) }
					</Button>
				) }
				<Button variant="primary" type="submit" size={ compact ? 'compact' : undefined } disabled={ busy } aria-busy={ busy }>
					{ busy && <Spinner /> }
					{ submitLabel }
				</Button>
			</div>
		</form>
	);
};

export default PostForm;
