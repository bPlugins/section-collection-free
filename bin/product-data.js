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

( async () => {
	try {
		const res = await fetch( URL, { signal: AbortSignal.timeout( 20000 ) } );
		if ( ! res.ok ) {
			throw new Error( `${ res.status } ${ res.statusText }` );
		}
		const data = keep( await res.json() );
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
	}
} )();
