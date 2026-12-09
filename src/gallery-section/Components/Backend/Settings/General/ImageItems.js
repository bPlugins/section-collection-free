import { __ } from '@wordpress/i18n';
import { TextControl } from '@wordpress/components';
import { InlineDetailMediaUpload, ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { measureImage } from '../../../../utils/items';

export const EMPTY_ITEM = { id: 0, url: '', width: 0, height: 0, alt: '', caption: '', category: '', link: '' };

/**
 * Settings of one image inside the ItemsPanel. The image itself is picked
 * with the bpl-tools inline media upload (URL field + Media Library button);
 * its size is measured so masonry / justified know the image's shape.
 */
const ImageSettings = ( { value, onChange, index, clickAction } ) => {
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );

	const setImage = async ( media ) => {
		const url = media?.url || '';
		const next = {
			...item,
			id: media?.id || 0,
			url,
			// The author's alt text and caption are kept when the image changes; empty ones are
			// filled from the Media Library.
			alt: item.alt || media?.alt || '',
			caption: item.caption || media?.caption || '',
		};
		onChange( updateData( value, next, index ) );
		const { width, height } = await measureImage( url );
		if ( width && height ) {
			onChange( updateData( value, { ...next, width, height }, index ) );
		}
	};

	return (
		<div className="bpsc-gl-item-settings">
			<InlineDetailMediaUpload
				label={ __( 'Image', 'section-collection' ) }
				placeholder={ __( 'Image URL…', 'section-collection' ) }
				value={ { id: item.id || null, url: item.url || '' } }
				onChange={ setImage }
			/>
			{ item.url && <img className="bpsc-gl-item-preview" src={ item.url } alt="" /> }
			<TextControl
				label={ __( 'Alt text', 'section-collection' ) }
				value={ item.alt || '' }
				onChange={ ( v ) => update( 'alt', v ) }
				help={ __( 'Describe the picture for screen readers and search engines. Empty = the alt text from the Media Library, or else the caption.', 'section-collection' ) }
			/>
			<TextControl label={ __( 'Caption', 'section-collection' ) } value={ item.caption || '' } onChange={ ( v ) => update( 'caption', v ) } />
			<TextControl
				label={ __( 'Category', 'section-collection' ) }
				value={ item.category || '' }
				onChange={ ( v ) => update( 'category', v ) }
				help={ __( 'Used by the filter tabs. Separate several with commas.', 'section-collection' ) }
			/>
			{ 'link' === clickAction && (
				<TextControl label={ __( 'Link', 'section-collection' ) } type="url" placeholder="https://" value={ item.link || '' } onChange={ ( v ) => update( 'link', v ) } />
			) }
		</div>
	);
};

/** Images panel: drag to reorder, duplicate, remove, add; each image's settings open below its title. */
const ImageItems = ( { items, onChange, clickAction } ) => (
	<div className="bpsc-gl-items">
		<ItemsPanel
			value={ items || [] }
			onChange={ onChange }
			// A stable component (an inline arrow would remount the fields on every keystroke);
			// the sortable ItemsPanel passes extra props such as clickAction through to it.
			ItemSettings={ ImageSettings }
			clickAction={ clickAction }
			newItem={ EMPTY_ITEM }
			itemLabel={ __( 'Image', 'section-collection' ) }
			design="sortable"
			minItem={ 0 }
		/>
	</div>
);

export default ImageItems;
