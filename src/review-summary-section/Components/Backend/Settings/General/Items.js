import { __ } from '@wordpress/i18n';
import { RangeControl, TextControl, TextareaControl, ToggleControl } from '@wordpress/components';
import { InlineDetailMediaUpload, ItemsPanel } from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';

export const EMPTY_REVIEW = { name: '', meta: '', avatar: { id: 0, url: '' }, rating: 5, date: '', title: '', text: '', verified: true, source: '' };
export const EMPTY_ASPECT = { label: '', score: 4.5 };
export const EMPTY_PLATFORM = { name: '', score: 4.5, count: '', url: '' };

/** Settings of one review (stable component: an inline arrow would remount the fields on every keystroke). */
const ReviewSettings = ( { value, onChange, index } ) => {
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );

	return (
		<div className="bpsc-rs-item-settings">
			<TextControl label={ __( 'Name', 'section-collection' ) } value={ item.name || '' } onChange={ ( v ) => update( 'name', v ) } />
			<TextControl label={ __( 'Role or place', 'section-collection' ) } value={ item.meta || '' } onChange={ ( v ) => update( 'meta', v ) } />
			<InlineDetailMediaUpload
				label={ __( 'Photo', 'section-collection' ) }
				placeholder={ __( 'Photo URL…', 'section-collection' ) }
				value={ { id: item.avatar?.id || null, url: item.avatar?.url || '' } }
				onChange={ ( media ) => update( 'avatar', { id: media?.id || 0, url: media?.url || '' } ) }
			/>
			<RangeControl label={ __( 'Stars', 'section-collection' ) } value={ item.rating ?? 5 } onChange={ ( v ) => update( 'rating', v ) } min={ 1 } max={ 5 } />
			<TextControl label={ __( 'Date', 'section-collection' ) } value={ item.date || '' } onChange={ ( v ) => update( 'date', v ) } help={ __( 'Any text, for example "March 2026" or "2 weeks ago".', 'section-collection' ) } />
			<TextControl label={ __( 'Review title', 'section-collection' ) } value={ item.title || '' } onChange={ ( v ) => update( 'title', v ) } />
			<TextareaControl label={ __( 'Review text', 'section-collection' ) } value={ item.text || '' } onChange={ ( v ) => update( 'text', v ) } rows={ 4 } />
			<ToggleControl label={ __( 'Verified customer', 'section-collection' ) } checked={ !! item.verified } onChange={ ( v ) => update( 'verified', v ) } __nextHasNoMarginBottom />
			<TextControl label={ __( 'Source', 'section-collection' ) } value={ item.source || '' } onChange={ ( v ) => update( 'source', v ) } help={ __( 'Where the review was posted, for example "Google".', 'section-collection' ) } />
		</div>
	);
};

const AspectSettings = ( { value, onChange, index } ) => {
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );
	return (
		<div className="bpsc-rs-item-settings">
			<TextControl label={ __( 'Label', 'section-collection' ) } value={ item.label || '' } onChange={ ( v ) => update( 'label', v ) } />
			<RangeControl label={ __( 'Score (out of 5)', 'section-collection' ) } value={ item.score ?? 0 } onChange={ ( v ) => update( 'score', v ) } min={ 0 } max={ 5 } step={ 0.1 } />
		</div>
	);
};

const PlatformSettings = ( { value, onChange, index } ) => {
	const item = value?.[ index ];
	if ( ! item ) {
		return null;
	}
	const update = ( field, v ) => onChange( updateData( value, v, index, field ) );
	return (
		<div className="bpsc-rs-item-settings">
			<TextControl label={ __( 'Platform name', 'section-collection' ) } value={ item.name || '' } onChange={ ( v ) => update( 'name', v ) } />
			<RangeControl label={ __( 'Score (out of 5)', 'section-collection' ) } value={ item.score ?? 0 } onChange={ ( v ) => update( 'score', v ) } min={ 0 } max={ 5 } step={ 0.1 } />
			<TextControl label={ __( 'Review count text', 'section-collection' ) } value={ item.count || '' } onChange={ ( v ) => update( 'count', v ) } help={ __( 'For example "612 reviews".', 'section-collection' ) } />
			<TextControl label={ __( 'Link', 'section-collection' ) } type="url" placeholder="https://" value={ item.url || '' } onChange={ ( v ) => update( 'url', v ) } help={ __( 'Your page on that platform. Opens in a new tab.', 'section-collection' ) } />
		</div>
	);
};

const list = ( ItemSettings, newItem, itemLabel ) =>
	function List( { items, onChange } ) {
		return (
			<div className="bpsc-rs-items">
				<ItemsPanel value={ items || [] } onChange={ onChange } ItemSettings={ ItemSettings } newItem={ newItem } itemLabel={ itemLabel } design="sortable" minItem={ 0 } />
			</div>
		);
	};

export const ReviewItems = list( ReviewSettings, EMPTY_REVIEW, __( 'Review', 'section-collection' ) );
export const AspectItems = list( AspectSettings, EMPTY_ASPECT, __( 'Aspect', 'section-collection' ) );
export const PlatformItems = list( PlatformSettings, EMPTY_PLATFORM, __( 'Platform', 'section-collection' ) );
