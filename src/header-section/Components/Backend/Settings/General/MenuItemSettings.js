import { __, sprintf } from '@wordpress/i18n';
import { useEffect, useRef, useState } from '@wordpress/element';
import { Button, Modal, RangeControl, SelectControl, TextControl, ToggleControl } from '@wordpress/components';
import { BButtonGroup, InlineDetailMediaUpload, Label } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import { menuTypeOptions, megaWidthOptions } from '../../../../utils/options';

export const newMenuItem = ( label = __( 'New item', 'section-collection' ) ) => ( {
	id: genId( 'mi' ),
	label,
	url: '#',
	newTab: false,
	nofollow: false,
	badge: '',
	description: '',
	children: [],
} );

/* ── Compact row editor (used inside the modal) ─────────────────────── */

const move = ( list, from, to ) => {
	const next = [ ...list ];
	const [ it ] = next.splice( from, 1 );
	next.splice( to, 0, it );
	return next;
};

/**
 * One compact link row: label + URL on one line, a small "more" toggle that
 * reveals new tab / nofollow / badge / description, move and delete buttons
 * that always stay inside the card. `children` (fly-out list) is optional.
 */
const LinkRow = ( { item, index, count, onChange, onMove, onDelete, withDescription = true, flyout } ) => {
	const [ more, setMore ] = useState( false );
	const [ fly, setFly ] = useState( false );
	const set = ( field, v ) => onChange( { ...item, [ field ]: v } );
	const kids = Array.isArray( item.children ) ? item.children : [];

	return (
		<div className="bpsc-hm-row">
			<div className="bpsc-hm-row-main">
				<input
					className="bpsc-hm-input"
					type="text"
					aria-label={ __( 'Label', 'section-collection' ) }
					placeholder={ __( 'Label', 'section-collection' ) }
					value={ item.label || '' }
					onChange={ ( e ) => set( 'label', e.target.value ) }
				/>
				<input
					className="bpsc-hm-input"
					type="text"
					aria-label={ __( 'URL', 'section-collection' ) }
					placeholder="https://..."
					value={ item.url || '' }
					onChange={ ( e ) => set( 'url', e.target.value ) }
				/>
				<div className="bpsc-hm-actions">
					<Button size="small" icon="admin-generic" label={ __( 'More options', 'section-collection' ) } isPressed={ more } onClick={ () => setMore( ! more ) } />
					{ flyout && <Button size="small" icon="networking" label={ __( 'Fly-out links', 'section-collection' ) } isPressed={ fly } onClick={ () => setFly( ! fly ) } /> }
					<Button size="small" icon="arrow-up-alt2" label={ __( 'Move up', 'section-collection' ) } disabled={ 0 === index } onClick={ () => onMove( index, index - 1 ) } />
					<Button size="small" icon="arrow-down-alt2" label={ __( 'Move down', 'section-collection' ) } disabled={ index >= count - 1 } onClick={ () => onMove( index, index + 1 ) } />
					<Button size="small" icon="trash" isDestructive label={ __( 'Delete', 'section-collection' ) } onClick={ onDelete } />
				</div>
			</div>

			{ more && (
				<div className="bpsc-hm-more">
					<ToggleControl label={ __( 'Open in new tab', 'section-collection' ) } checked={ !! item.newTab } onChange={ ( v ) => set( 'newTab', v ) } />
					<ToggleControl label={ __( 'rel="nofollow"', 'section-collection' ) } checked={ !! item.nofollow } onChange={ ( v ) => set( 'nofollow', v ) } />
					<TextControl label={ __( 'Badge', 'section-collection' ) } value={ item.badge || '' } onChange={ ( v ) => set( 'badge', v ) } />
					{ withDescription && <TextControl label={ __( 'Short description', 'section-collection' ) } value={ item.description || '' } onChange={ ( v ) => set( 'description', v ) } /> }
				</div>
			) }

			{ flyout && fly && (
				<div className="bpsc-hm-fly">
					<span className="bpsc-hm-sub-title">{ __( 'Fly-out links', 'section-collection' ) }</span>
					<LinkList items={ kids } onChange={ ( v ) => set( 'children', v ) } addLabel={ __( 'Add fly-out link', 'section-collection' ) } newLabel={ __( 'New link', 'section-collection' ) } />
				</div>
			) }
		</div>
	);
};

/** A list of LinkRows with an "+ Add" button. */
const LinkList = ( { items, onChange, addLabel, newLabel, flyout = false } ) => (
	<div className="bpsc-hm-list">
		{ items.map( ( it, i ) => (
			<LinkRow
				key={ it.id || i }
				item={ it }
				index={ i }
				count={ items.length }
				flyout={ flyout }
				onChange={ ( v ) => onChange( updateData( items, v, i ) ) }
				onMove={ ( from, to ) => onChange( move( items, from, to ) ) }
				onDelete={ () => onChange( items.filter( ( _, n ) => n !== i ) ) }
			/>
		) ) }
		<Button className="bpsc-hm-add" variant="tertiary" icon="plus" onClick={ () => onChange( [ ...items, { ...newMenuItem( newLabel ), children: [] } ] ) }>
			{ addLabel }
		</Button>
	</div>
);

/* ── The modal ──────────────────────────────────────────────────────── */

const MegaEditor = ( { item, update, updateIn } ) => {
	const columns = item.children || [];
	const mega = item.mega || {};
	const featured = mega.featured || {};
	const cols = Math.min( 4, Math.max( 2, mega.columns || 3 ) );
	const setCol = ( i, v ) => update( 'children', updateData( columns, v, i ) );

	return (
		<>
			<div className="bpsc-hm-cols" style={ { '--bpsc-hm-cols': cols } }>
				{ columns.map( ( col, i ) => (
					<div className="bpsc-hm-card" key={ col.id || i }>
						<div className="bpsc-hm-card-head">
							<span className="bpsc-hm-card-title">{ sprintf( /* translators: %d: column number */ __( 'Column %d', 'section-collection' ), i + 1 ) }</span>
							<div className="bpsc-hm-actions">
								<Button size="small" icon="arrow-left-alt2" label={ __( 'Move column left', 'section-collection' ) } disabled={ 0 === i } onClick={ () => update( 'children', move( columns, i, i - 1 ) ) } />
								<Button size="small" icon="arrow-right-alt2" label={ __( 'Move column right', 'section-collection' ) } disabled={ i >= columns.length - 1 } onClick={ () => update( 'children', move( columns, i, i + 1 ) ) } />
								<Button size="small" icon="trash" isDestructive label={ __( 'Delete column', 'section-collection' ) } onClick={ () => update( 'children', columns.filter( ( _, n ) => n !== i ) ) } />
							</div>
						</div>
						<div className="bpsc-hm-fields">
							<TextControl label={ __( 'Heading', 'section-collection' ) } value={ col.label || '' } onChange={ ( v ) => setCol( i, { ...col, label: v } ) } />
							<TextControl label={ __( 'Heading link (optional)', 'section-collection' ) } placeholder="https://..." value={ col.url || '' } onChange={ ( v ) => setCol( i, { ...col, url: v } ) } />
						</div>
						<LinkList
							items={ col.children || [] }
							onChange={ ( v ) => setCol( i, { ...col, children: v } ) }
							addLabel={ __( 'Add link', 'section-collection' ) }
							newLabel={ __( 'New link', 'section-collection' ) }
						/>
					</div>
				) ) }
			</div>
			<Button
				className="bpsc-hm-add-col"
				variant="secondary"
				icon="plus"
				onClick={ () => update( 'children', [ ...columns, { id: genId( 'col' ), label: __( 'New column', 'section-collection' ), url: '', children: [ newMenuItem( __( 'New link', 'section-collection' ) ) ] } ] ) }
			>
				{ __( 'Add column', 'section-collection' ) }
			</Button>

			<div className="bpsc-hm-card bpsc-hm-featured">
				<div className="bpsc-hm-card-head">
					<span className="bpsc-hm-card-title">{ __( 'Featured card', 'section-collection' ) }</span>
				</div>
				<ToggleControl label={ __( 'Show featured card', 'section-collection' ) } checked={ !! featured.enabled } onChange={ ( v ) => updateIn( v, 'mega', 'featured', 'enabled' ) } />
				{ featured.enabled && (
					<div className="bpsc-hm-featured-grid">
						<InlineDetailMediaUpload label={ __( 'Image (optional)', 'section-collection' ) } value={ featured.image || {} } onChange={ ( v ) => updateIn( v || {}, 'mega', 'featured', 'image' ) } />
						<div className="bpsc-hm-fields">
							<TextControl label={ __( 'Title', 'section-collection' ) } value={ featured.title || '' } onChange={ ( v ) => updateIn( v, 'mega', 'featured', 'title' ) } />
							<TextControl label={ __( 'Text', 'section-collection' ) } value={ featured.text || '' } onChange={ ( v ) => updateIn( v, 'mega', 'featured', 'text' ) } />
							<TextControl label={ __( 'Button text', 'section-collection' ) } value={ featured.ctaText || '' } onChange={ ( v ) => updateIn( v, 'mega', 'featured', 'ctaText' ) } />
							<TextControl label={ __( 'Button URL', 'section-collection' ) } placeholder="https://..." value={ featured.ctaUrl || '' } onChange={ ( v ) => updateIn( v, 'mega', 'featured', 'ctaUrl' ) } />
						</div>
					</div>
				) }
			</div>
		</>
	);
};

const MenuEditorModal = ( { item, update, updateIn, onClose } ) => {
	const isMega = 'mega' === item.type;
	return (
		<Modal
			className="bpsc-hm-modal"
			title={ sprintf( /* translators: 1: menu item label, 2: "mega menu" or "dropdown" */ '%1$s — %2$s', item.label || __( 'Menu item', 'section-collection' ), isMega ? __( 'mega menu', 'section-collection' ) : __( 'dropdown', 'section-collection' ) ) }
			onRequestClose={ onClose }
			size="large"
		>
			<div className="bpsc-hm-body">
				{ isMega ? (
					<MegaEditor item={ item } update={ update } updateIn={ updateIn } />
				) : (
					<div className="bpsc-hm-card bpsc-hm-dropdown">
						<LinkList
							items={ item.children || [] }
							onChange={ ( v ) => update( 'children', v ) }
							addLabel={ __( 'Add sub-item', 'section-collection' ) }
							newLabel={ __( 'New link', 'section-collection' ) }
							flyout
						/>
					</div>
				) }
			</div>
			<div className="bpsc-hm-footer">
				<Button variant="primary" onClick={ onClose }>{ __( 'Done', 'section-collection' ) }</Button>
			</div>
		</Modal>
	);
};

/**
 * BButtonGroup measures its sliding highlight on mount; inside a collapsed
 * repeater item the width is 0, so the highlight (and the active label) would
 * be invisible. Re-mount it the first time it becomes visible.
 */
const TypePicker = ( { value, onChange } ) => {
	const ref = useRef( null );
	const [ key, setKey ] = useState( 0 );
	useEffect( () => {
		const el = ref.current;
		if ( ! el || 'undefined' === typeof ResizeObserver ) return undefined;
		let seen = el.getBoundingClientRect().width > 0;
		const ro = new ResizeObserver( () => {
			const visible = el.getBoundingClientRect().width > 0;
			if ( visible && ! seen ) setKey( ( k ) => k + 1 );
			seen = visible;
		} );
		ro.observe( el );
		return () => ro.disconnect();
	}, [] );

	return (
		<div ref={ ref }>
			<BButtonGroup key={ key } className="bpsc-hm-type" label="" value={ value } options={ menuTypeOptions } paddingX="11px" fontSize="12px" onChange={ onChange } />
		</div>
	);
};

/* ── Sidebar: the item's own fields + a summary and "Edit" button ───── */

const countLinks = ( cols ) => ( cols || [] ).reduce( ( n, c ) => n + ( c.children || [] ).length, 0 );

/** Top-level item. */
export const TopItemSettings = ( { attributes, setAttributes, arrKey, value, onChange, index } ) => {
	const [ open, setOpen ] = useState( false );
	const list = ( attributes ? attributes[ arrKey ] : value ) || [];
	const item = list[ index ] || {};
	const setList = ( v ) => ( attributes ? setAttributes( { [ arrKey ]: v } ) : onChange( v ) );
	const update = ( field, val ) => setList( updateData( list, val, index, field ) );
	const updateIn = ( val, ...path ) => setList( updateData( list, val, index, ...path ) );

	const type = item.type || 'link';
	const mega = item.mega || {};
	const kids = item.children || [];

	const summary = 'mega' === type
		? sprintf( /* translators: 1: columns, 2: links */ __( '%1$d columns · %2$d links', 'section-collection' ), kids.length, countLinks( kids ) )
		: sprintf( /* translators: %d: number of sub-items */ __( '%d sub-items', 'section-collection' ), kids.length );

	return (
		<div className="bpsc-hm-sidebar">
			<Label className="mt10">{ __( 'Item type', 'section-collection' ) }</Label>
			<TypePicker value={ type } onChange={ ( v ) => update( 'type', v ) } />

			<TextControl className="mt10" label={ __( 'Label', 'section-collection' ) } value={ item.label || '' } onChange={ ( v ) => update( 'label', v ) } />
			<TextControl
				className="mt10"
				label={ __( 'URL', 'section-collection' ) }
				placeholder="https://..."
				help={ 'link' === type ? undefined : __( 'Leave empty to make the label a button that opens the panel.', 'section-collection' ) }
				value={ item.url || '' }
				onChange={ ( v ) => update( 'url', v ) }
			/>
			<ToggleControl className="mt10" label={ __( 'Open in new tab', 'section-collection' ) } checked={ !! item.newTab } onChange={ ( v ) => update( 'newTab', v ) } />
			<ToggleControl className="mt10" label={ __( 'Add rel="nofollow"', 'section-collection' ) } checked={ !! item.nofollow } onChange={ ( v ) => update( 'nofollow', v ) } />
			<TextControl className="mt10" label={ __( 'Badge (optional)', 'section-collection' ) } placeholder={ __( 'New', 'section-collection' ) } value={ item.badge || '' } onChange={ ( v ) => update( 'badge', v ) } />

			{ 'mega' === type && (
				<>
					<RangeControl className="mt10" label={ __( 'Mega columns', 'section-collection' ) } value={ mega.columns || 3 } min={ 2 } max={ 4 } onChange={ ( v ) => updateIn( v, 'mega', 'columns' ) } />
					<SelectControl className="mt10" label={ __( 'Panel width', 'section-collection' ) } value={ mega.width || 'container' } options={ megaWidthOptions } onChange={ ( v ) => updateIn( v, 'mega', 'width' ) } />
				</>
			) }

			{ 'link' !== type && (
				<div className="bpsc-hm-summary">
					<span>{ summary }</span>
					<Button variant="secondary" className="bpsc-hm-edit" onClick={ () => setOpen( true ) }>
						{ 'mega' === type ? __( 'Edit mega menu', 'section-collection' ) : __( 'Edit dropdown', 'section-collection' ) }
					</Button>
				</div>
			) }

			{ open && 'link' !== type && <MenuEditorModal item={ item } update={ update } updateIn={ updateIn } onClose={ () => setOpen( false ) } /> }
		</div>
	);
};
