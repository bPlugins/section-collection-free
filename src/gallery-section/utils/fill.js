/**
 * Featured layout: the big first image takes 2×2 cells, which can leave empty
 * cells at the end of the grid. The LAST visible image is stretched over them.
 * Twin of bpsc_gl_fill_vars() in render.php; used by view.js (after filtering /
 * Load more) and the editor preview.
 */

export const parseRatio = ( r ) => {
	const [ a, b ] = String( r || '4/3' ).split( '/' ).map( Number );
	return a > 0 && b > 0 ? [ a, b ] : [ 4, 3 ];
};

/**
 * @param {number}  n      Visible images.
 * @param {number}  c      Columns on this device.
 * @param {boolean} mobile Phones: the big image is one full-width row (not 2×2).
 * @return {{span: number, rows: number, solo: boolean}} Columns (and rows) for the last image; solo = alone in its row.
 */
export const fillSpan = ( n, c, mobile ) => {
	if ( n < 2 || c < 2 ) {
		return { span: 1, rows: 1, solo: false };
	}
	// Only one image next to the big one: it takes the whole space beside it.
	if ( 2 === n && ! mobile && c > 2 ) {
		return { span: c - 2, rows: 2, solo: false };
	}
	let rest = n - 1;
	if ( ! mobile ) {
		// The cells beside the big image (2 rows × c-2 columns) fill first.
		const beside = 2 * ( c - 2 );
		if ( rest <= beside ) {
			return { span: 1, rows: 1, solo: false };
		}
		rest -= beside;
	}
	const rem = rest % c;
	if ( ! rem ) {
		return { span: 1, rows: 1, solo: false };
	}
	const span = c - rem + 1;
	return { span, rows: 1, solo: span === c };
};

/**
 * Custom properties for the last image: --bpsc-gl-fs-* (columns) and
 * --bpsc-gl-far-* (aspect ratio: auto = take the row's height; a wide ratio
 * when it is alone in its row, so it keeps the height of one normal cell).
 */
export const fillVars = ( n, cols, ratio ) => {
	const [ a, b ] = parseRatio( ratio );
	const vars = {};
	[ [ 'd', cols.d, false ], [ 't', cols.t, false ], [ 'm', cols.m, true ] ].forEach( ( [ k, c, mobile ] ) => {
		const { span, rows, solo } = fillSpan( n, c, mobile );
		vars[ `--bpsc-gl-fs-${ k }` ] = String( span );
		vars[ `--bpsc-gl-fr-${ k }` ] = String( rows );
		// 2 rows (one image beside the big one): its own shape sets the height of both.
		vars[ `--bpsc-gl-far-${ k }` ] = 1 === span && 1 === rows ? `${ a }/${ b }` : rows > 1 ? `${ span * a }/${ rows * b }` : solo ? `${ span * a }/${ b }` : 'auto';
	} );
	return vars;
};
