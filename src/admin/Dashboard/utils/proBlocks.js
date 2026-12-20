// Catalog of the sections in Section Collection Pro (a separate plugin), shown
// on the Pro Sections page. Entries live in proBlocks.json: name, title,
// description and demo (falls back to the product page when empty). JSON can't
// carry JSX, so each card's icon is attached here (proIcon is the fallback).

import { __, sprintf } from '@wordpress/i18n';
import data from './proBlocks.json';
import blockIcons from './blockIcons';

const proIcon = (
	<svg width='22' height='22' viewBox='0 0 24 24' fill='none' xmlns='http://www.w3.org/2000/svg'>
		<rect x='3' y='3' width='18' height='5' rx='1.5' fill='currentColor' />
		<rect x='3' y='9.5' width='11.5' height='11.5' rx='1.5' fill='currentColor' opacity='0.9' />
		<rect x='16' y='9.5' width='5' height='5' rx='1.5' fill='currentColor' opacity='0.6' />
		<rect x='16' y='16' width='5' height='5' rx='1.5' fill='currentColor' opacity='0.6' />
	</svg>
);

// Section Collection Pro checkout (Freemius).
export const premiumPlan = {
	priceLabel: sprintf( /* translators: %s: yearly price */ __( 'From %s/yr', 'section-collection' ), '$59' ),
	freemius: { product_id: '32173', plan_id: '52795', public_key: 'pk_face61a1423f9128eaeb000f0b809' },
};

export const proBlocks = ( Array.isArray( data ) ? data : [] ).map( ( block ) => ( {
	...block,
	icon: blockIcons[ block.name ] || proIcon,
} ) );
