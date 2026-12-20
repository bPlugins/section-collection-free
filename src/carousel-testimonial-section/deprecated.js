import metadata from './block.json';
import saveV212 from './save-v212';

/**
 * v2 — the markup saved up to 2.1.2 (rgba() colours, aria-roledescription in the HTML).
 * 2.1.3 saves hex colours and sets aria-roledescription from view.js, because WordPress
 * removed those parts when a user without unfiltered_html saved, and the block then showed
 * "This block contains unexpected or invalid content". This entry keeps older posts valid;
 * the editor moves them to the new markup the next time they are saved.
 */
const v2 = {
	attributes: metadata.attributes,
	supports: metadata.supports,
	save: saveV212,
};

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
	save: saveV212,
};

export default [ v2, v1 ];
