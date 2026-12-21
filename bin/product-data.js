#!/usr/bin/env node
/**
 * Refreshes src/admin/Dashboard/utils/product.json: the Pro plans, prices and
 * free vs Pro feature lists shown on the dashboard's Pricing and Feature
 * Comparison pages.
 *
 * The WordPress.org build ships this data instead of letting the admin's
 * browser fetch it from api.bplugins.com (no request to our servers).
 * Only the fields the pages use are kept (id, slug, title, plans).
 *
 * Run by bin/release-zip.js before the build. If the API can't be reached the
 * saved file is kept and a warning is printed.
 *
 *   node bin/product-data.js
 */

const fs = require( 'fs' );
const path = require( 'path' );

const PRODUCT_ID = '32173';
const URL = `https://api.bplugins.com/wp-json/bpl/v1/products/${ PRODUCT_ID }`;
const OUT = path.join( __dirname, '..', 'src', 'admin', 'Dashboard', 'utils', 'product.json' );

// What the FREE plugin really does (WordPress.org guideline 9: the dashboard's
// Pricing and Feature Comparison pages must not misstate the free plugin).
// The API's free list is shared with the sales site and was out of date
// (55 sections, block patterns, template library); this list replaces it, and
// the Pro plan shows these plus only what Pro adds.
const FREE_FEATURES = [
	'60+ ready-made section blocks',
	'Style presets for most sections',
	'Section manager (turn any section on or off)',
	'Responsive controls (desktop, tablet, mobile)',
	'Section scripts load only on pages that use them',
	'Newsletter and contact form entries saved in your site',
	'Newsletter services (Mailchimp, ConvertKit, Brevo, MailerLite and others)',
	'Privacy tools: export and erase form entries',
].map( ( title ) => ( { title, description: null } ) );

const honestFeatures = ( plans ) => {
	const free = plans.find( ( p ) => 'free' === p.name );
	if ( ! free ) {
		return plans;
	}
	const oldFree = new Set( ( free.features || [] ).map( ( f ) => f.title ) );
	return plans.map( ( p ) => ( {
		...p,
		features: 'free' === p.name
			? FREE_FEATURES
			: [ ...FREE_FEATURES, ...( p.features || [] ).filter( ( f ) => ! oldFree.has( f.title ) ) ],
	} ) );
};

const keep = ( data ) => ( {
	id: String( data.id ),
	slug: data.slug,
	title: data.title,
	plans: ( data.plans || [] ).map( ( plan ) => {
		const out = {
			id: plan.id,
			name: plan.name,
			title: plan.title,
			description: plan.description,
		};
		if ( plan.pricing ) {
			out.pricing = plan.pricing;
		}
		out.features = plan.features || [];
		return out;
	} ),
} );

// Freemius cuts feature titles at 64 characters, often inside a "( … )" note: drop the cut note.
const fixCutTitles = ( plans ) => plans.map( ( plan ) => ( {
	...plan,
	features: ( plan.features || [] ).map( ( f ) => {
		const t = String( f.title || '' );
		const open = t.lastIndexOf( '(' );
		return open > 0 && t.indexOf( ')', open ) < 0 ? { ...f, title: t.slice( 0, open ).trim() } : f;
	} ),
} ) );

( async () => {
	try {
		const res = await fetch( URL, { signal: AbortSignal.timeout( 20000 ) } );
		if ( ! res.ok ) {
			throw new Error( `${ res.status } ${ res.statusText }` );
		}
		const data = keep( await res.json() );
		data.plans = fixCutTitles( honestFeatures( data.plans ) );
		if ( data.id !== PRODUCT_ID || ! data.plans.length ) {
			throw new Error( 'unexpected answer (wrong product or no plans)' );
		}
		const json = JSON.stringify( data, null, '\t' ) + '\n';
		const old = fs.existsSync( OUT ) ? fs.readFileSync( OUT, 'utf8' ) : '';
		fs.writeFileSync( OUT, json );
		console.log( old === json ? 'Product data unchanged.' : `Product data updated (${ data.plans.length } plans).` );
	} catch ( e ) {
		if ( ! fs.existsSync( OUT ) ) {
			console.error( `Product data: ${ e.message }, and no saved copy exists.` );
			process.exit( 1 );
		}
		console.warn( `⚠ Product data not refreshed (${ e.message }); the saved copy is used.` );
		// Still correct the saved copy's feature lists.
		const saved = JSON.parse( fs.readFileSync( OUT, 'utf8' ) );
		saved.plans = fixCutTitles( honestFeatures( saved.plans ) );
		fs.writeFileSync( OUT, JSON.stringify( saved, null, '\t' ) + '\n' );
	}
} )();
