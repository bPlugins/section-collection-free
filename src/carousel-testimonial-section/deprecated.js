import metadata from './block.json';
import save from './save';

/**
 * v1 — before 2.0.10 the default tags were saved as "Top Client", "Verified" and "Featured"
 * and uppercased only through CSS text-transform. 2.0.10 removed the transform and wrote the
 * defaults in capitals instead, so blocks that kept the old default tags showed
 * "This block contains unexpected or invalid content" in the editor. This entry parses them
 * with the old defaults, so they stay valid and keep their saved text.
 */
const OLD_TAGS = [ 'Top Client', 'Verified', 'Featured' ];

const v1 = {
	attributes: {
		...metadata.attributes,
		testimonials: {
			...metadata.attributes.testimonials,
			default: metadata.attributes.testimonials.default.map( ( item, i ) => ( OLD_TAGS[ i ] ? { ...item, tag: OLD_TAGS[ i ] } : item ) ),
		},
	},
	supports: metadata.supports,
	save,
};

export default [ v1 ];
