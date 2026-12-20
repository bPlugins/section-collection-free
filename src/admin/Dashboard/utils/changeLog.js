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
		version: '2.1.3 - 19 December, 2026',
		type: 'update',
		list: [
			__( '<strong>Improve:</strong> Every section\'s headings, text and links are now in the page HTML, so search engines and AI crawlers read them (not only the Footer).', 'section-collection' ),
			__( '<strong>Fixed:</strong> Carousel Testimonial and Money Back Guarantee Card stay valid when an Author saves the page.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Security: Storytelling and Resource Download headings are cleaned before they are shown.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Security: Contact Form and Newsletter recipients can only be set on published pages; Snippet Copy sizes are checked.', 'section-collection' ),
			__( '<strong>Fixed:</strong> "Start Now" button on multisite, Feature Comparison data, and four missing editor style files.', 'section-collection' ),
			__( '<strong>Improve:</strong> No unused script on every page; the opt-in loads nothing on the Plugins screen unless you opted in.', 'section-collection' ),
			__( '<strong>Changed:</strong> Default stock photos and photos of people replaced by CC0 photos and our own drawings; pages that use them update automatically.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Awards style 2 stat strip shown twice, Schedule past events in the page HTML, Filterable Showcase new-tab setting, and an Animation setting in Ticker that did nothing.', 'section-collection' ),
			__( '<strong>Improve:</strong> The dashboard can now be translated.', 'section-collection' ),
			__( '<strong>Changed:</strong> The last third-party pictures and real company names in default text are replaced; text you changed is kept.', 'section-collection' ),
			__( '<strong>Fixed:</strong> Five sections\' CSS now stays inside the section, Testimonials style 3 quotes overlapping, and a PHP warning when deactivating an opted-in site.', 'section-collection' ),
			__( '<strong>Changed:</strong> Our Plugins lists only plugins on WordPress.org, more dashboard text can be translated, and Feature Overview sample text no longer describes another plugin.', 'section-collection' )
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
	{
		version: '2.1.1 - 15 December, 2026',
		type: 'new',
		list: [
			__( '<strong>New:</strong> Review Summary Section (free): your average rating with star bars, an optional rating by aspect and review-platform badges, next to review cards. Visitors click a star bar to read only those reviews. Four layouts and five styles.', 'section-collection' ),
			__( '<strong>New:</strong> Comparison Table Section (free): compare products or plans in columns with ticks, crosses or your own text, grouped rows, a highlighted column with a badge and a button per column. Phone-friendly cards or sideways scrolling, and five styles.', 'section-collection' ),
			__( '<strong>Improve:</strong> Google fonts load only for a font you pick; the default fonts always come from the plugin.', 'section-collection' ),
			__( '<strong>Improve:</strong> Safer Contact Form and Newsletter notifications, and section content is escaped when it is printed.', 'section-collection' ),
			__( '<strong>Remove:</strong> The Template Library (its templates need the bBlocks plugin, which is no longer on WordPress.org). Pages you already built do not change.', 'section-collection' )
		],
	},
];
