import { resolveAssets } from '../../utils/assets';

/**
 * Rating maths shared by the editor preview. PHP twin: bpsc_rs_summary() and
 * the helpers above it in render.php — keep both identical.
 */

export const STARS = [ 5, 4, 3, 2, 1 ];

const num = ( v, fb = 0 ) => {
	const n = parseFloat( v );
	return Number.isFinite( n ) ? n : fb;
};

/** 1–5 whole stars (a review's own rating). */
export const reviewRating = ( v ) => Math.max( 1, Math.min( 5, Math.round( num( v, 5 ) ) ) );

/** 0–5, one decimal (aspect / platform scores). */
export const score5 = ( v ) => Math.max( 0, Math.min( 5, Math.round( num( v, 0 ) * 10 ) / 10 ) );

/** "4.7" (always one decimal). */
export const fmtScore = ( v ) => score5( v ).toFixed( 1 );

/** 1248 -> "1,248" in the visitor's / editor's locale. */
export const fmtNumber = ( v ) => Math.max( 0, Math.round( num( v, 0 ) ) ).toLocaleString();

/** Replace the first %s in an author's text. */
export const fill = ( tpl, value ) => String( tpl || '' ).replace( '%s', value );

/**
 * Everything the summary shows: average, total, per-star counts and
 * percentages. Automatic mode works it all out from the per-star counts;
 * manual mode takes the average and total as typed (the bars still use the counts).
 *
 * @param {Object} summary Summary attribute.
 * @return {Object} { average, total, stars: [ { star, count, percent } ] }
 */
export const getSummary = ( summary ) => {
	const counts = summary?.counts || {};
	const stars = STARS.map( ( star ) => ( { star, count: Math.max( 0, Math.round( num( counts[ `s${ star }` ], 0 ) ) ) } ) );
	const sum = stars.reduce( ( a, s ) => a + s.count, 0 );
	stars.forEach( ( s ) => {
		s.percent = sum ? Math.round( ( s.count / sum ) * 100 ) : 0;
	} );

	let average;
	let total;
	if ( 'manual' === summary?.mode ) {
		average = score5( summary?.average );
		total = Math.max( 0, Math.round( num( summary?.total, 0 ) ) );
	} else {
		total = sum;
		average = sum ? score5( stars.reduce( ( a, s ) => a + s.star * s.count, 0 ) / sum ) : 0;
	}
	return { average, total, stars };
};

/** Width of the filled star layer, 0–100. */
export const starPercent = ( v ) => Math.round( ( score5( v ) / 5 ) * 1000 ) / 10;

/** Avatar URL of a review ("bpsc-asset:" tokens resolved). */
export const avatarUrl = ( review ) => resolveAssets( String( review?.avatar?.url || '' ).trim() );

/** "Maya Rodrigues" -> "MR". */
export const initials = ( name ) =>
	String( name || '' )
		.trim()
		.split( /\s+/ )
		.filter( Boolean )
		.slice( 0, 2 )
		.map( ( w ) => w.charAt( 0 ).toUpperCase() )
		.join( '' ) || '?';
