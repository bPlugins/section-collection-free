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
		version: '2.1.6 - 5 January, 2027',
		type: 'update',
		list: [
			__( '<strong>Improve:</strong> The shared editor library is updated. Your pages and saved settings stay the same.', 'section-collection' ),
			__( '<strong>Fix:</strong> Info Grid, Modern FAQ, Slider and Feature Details show highlighted, crossed-out, small and code text again.', 'section-collection' ),
			__( '<strong>Fix:</strong> Ticker: Rotate, Offset and Skew in the Advanced tab can be set again.', 'section-collection' )
		],
	},
	{
		version: '2.1.5 - 2 January, 2027',
		type: 'update',
		list: [
			__( '<strong>Fixed:</strong> Security: the slider library is updated. Slider and Testimonials look and work the same.', 'section-collection' ),
			__( '<strong>Remove:</strong> Settings that had no effect are gone from the editor. Your pages do not change.', 'section-collection' )
		],
	},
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
];
