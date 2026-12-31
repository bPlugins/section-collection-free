// Release notes shown on the dashboard Welcome page (bpl-tools Changelog card).
//
// Keep this to the LATEST THREE releases and in sync with the `== Changelog ==`
// section of readme.txt — this is the summary users see in wp-admin, the readme
// is the full history.
//
// A list item may open with a <strong> label, which the card turns into a
// coloured badge. Recognised labels: New / Add, Update, Improve / Improvement,
// Fix / Fixed / Remove.
import { __ } from '@wordpress/i18n';

export const changeLog = [
	{
		version: '2.1.4 - 31 December, 2026',
		type: 'update',
		list: [
			__( '<strong>Fixed:</strong> Security: section texts and links, form notification emails and style values are checked more strictly. Please update.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Section settings open on every WordPress version from 6.3 to 7.2 and in Appearance > Widgets.', 'section-collection' ),
			__( '<strong>Fixed:</strong> A section no longer stays empty when one of its texts contains a quote code.', 'section-collection' ),
			__( '<strong>Improve:</strong> Many more editor and dashboard texts can be translated, and the editor styles never touch other plugins.', 'section-collection' ),
			__( '<strong>Changed:</strong> The usage-data opt-in no longer mentions offers. Your earlier answer is kept.', 'section-collection' )
		],
	},
	{
		version: '2.1.3 - 21 December, 2026',
		type: 'update',
		list: [
			__( '<strong>Improve:</strong> Every section\'s headings, text and links are now in the page HTML, so search engines and AI crawlers read them.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Security: headings, chart and colour values, Snippet Copy sizes and form recipients are checked before use.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Carousel Testimonial and Money Back Guarantee Card stay valid when an Author saves; several section display fixes.', 'section-collection' ),
			__( '<strong>Changed:</strong> Default photos and illustrations replaced by CC0 photos and our own drawings; your own pictures and text are kept.', 'section-collection' ),
			__( '<strong>Improve:</strong> Faster editor (the script loads once); opt-in loads nothing on the Plugins screen; editor styles no longer touch other plugins.', 'section-collection' )
		],
	},
	{
		version: '2.1.2 - 18 December, 2026',
		type: 'update',
		list: [
			__( '<strong>Improve:</strong> Footer section links (such as Privacy Policy and Refund Policy) are now in the page HTML, so search engines and AI shopping crawlers find them.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Gradient backgrounds with a photo in them (such as a dark overlay on a picture) show again.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Security: links in six sections accept only web, email, phone and relative links.', 'section-collection' )
		],
	},
];
