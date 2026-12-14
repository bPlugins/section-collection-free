import { CELL_TYPES } from './options';

/** Plain text: tags removed, trimmed (twin of bpsc_ct_plain()). */
export const plain = ( v ) => String( v ?? '' ).replace( /<[^>]*>/g, '' ).trim();

/** One cell -> { type, text } with a whitelisted type (twin of bpsc_ct_cell()). */
export const getCell = ( row, colId ) => {
	const raw = row?.cells?.[ colId ] || {};
	const text = plain( raw.text );
	let type = CELL_TYPES.includes( raw.type ) ? raw.type : 'empty';
	if ( 'text' === type && ! text ) type = 'empty';
	return { type, text };
};

/**
 * Rows grouped under their "Group heading" rows (twin of bpsc_ct_groups()).
 * Rows before the first heading form a group without a label; empty labels
 * are skipped; a heading with no rows under it is dropped.
 *
 * @param {Array} rows Rows attribute.
 * @return {Array} [ { label, rows: [ row… ] } ]
 */
export const getGroups = ( rows ) => {
	const groups = [];
	let current = { label: '', rows: [] };
	( Array.isArray( rows ) ? rows : [] ).forEach( ( row ) => {
		const label = plain( row?.label );
		if ( ! label ) return;
		if ( 'group' === row.type ) {
			if ( current.rows.length ) groups.push( current );
			current = { label, rows: [] };
			return;
		}
		current.rows.push( { ...row, label, desc: plain( row.desc ) } );
	} );
	if ( current.rows.length ) groups.push( current );
	return groups;
};

/** A random, short column id that is not in `taken`. */
export const newColumnId = ( taken ) => {
	let id;
	do {
		id = `c${ Math.random().toString( 36 ).slice( 2, 7 ) }`;
	} while ( taken.has( id ) );
	return id;
};

/**
 * After the columns list changes in the sidebar: give added / duplicated
 * columns their own id (a duplicate also copies its cells) and drop the cells
 * of removed columns. Returns the new { columns, rows }.
 *
 * @param {Array} next New columns from ItemsPanel.
 * @param {Array} rows Current rows.
 */
export const syncColumns = ( next, rows ) => {
	const seen = new Set();
	const copies = []; // [ fromId, toId ]
	const all = new Set( next.map( ( c ) => c?.id ).filter( Boolean ) );
	const columns = next.map( ( col ) => {
		if ( col?.id && ! seen.has( col.id ) ) {
			seen.add( col.id );
			return col;
		}
		const id = newColumnId( new Set( [ ...all, ...seen ] ) );
		seen.add( id );
		if ( col?.id ) copies.push( [ col.id, id ] );
		return { ...col, id };
	} );

	const nextRows = ( Array.isArray( rows ) ? rows : [] ).map( ( row ) => {
		const cells = {};
		Object.keys( row?.cells || {} ).forEach( ( k ) => {
			if ( seen.has( k ) ) cells[ k ] = row.cells[ k ];
		} );
		copies.forEach( ( [ from, to ] ) => {
			if ( row?.cells?.[ from ] ) cells[ to ] = { ...row.cells[ from ] };
		} );
		return { ...row, cells };
	} );
	return { columns, rows: nextRows };
};
