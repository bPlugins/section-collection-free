// Release notes shown on the dashboard Welcome page (bpl-tools Changelog card).
//
// Keep this to the LATEST THREE releases and in sync with the `== Changelog ==`
// section of readme.txt — this is the summary users see in wp-admin, the readme
// is the full history.
//
// A list item may open with a <strong> label, which the card turns into a
// coloured badge. Recognised labels: New / Add, Update, Improve / Improvement,
// Fix / Fixed / Remove.
export const changeLog = [
	{
		version: '2.1.3 - 19 December, 2026',
		type: 'update',
		list: [
			'<strong>Improve:</strong> Every section\'s headings, text and links are now in the page HTML, so search engines and AI crawlers read them (not only the Footer).',
			'<strong>Fixed:</strong> Carousel Testimonial and Money Back Guarantee Card stay valid when an Author saves the page.',
			'<strong>Fixed:</strong> Security: Storytelling and Resource Download headings are cleaned before they are shown.'
		],
	},
	{
		version: '2.1.2 - 18 December, 2026',
		type: 'update',
		list: [
			'<strong>Improve:</strong> Footer section links (such as Privacy Policy and Refund Policy) are now in the page HTML, so search engines and AI shopping crawlers find them.',
			'<strong>Fixed:</strong> Gradient backgrounds with a photo in them (such as a dark overlay on a picture) show again.',
			'<strong>Fixed:</strong> Security: links in six sections accept only web, email, phone and relative links.'
		],
	},
	{
		version: '2.1.1 - 15 December, 2026',
		type: 'new',
		list: [
			'<strong>New:</strong> Review Summary Section (free): your average rating with star bars, an optional rating by aspect and review-platform badges, next to review cards. Visitors click a star bar to read only those reviews. Four layouts and five styles.',
			'<strong>New:</strong> Comparison Table Section (free): compare products or plans in columns with ticks, crosses or your own text, grouped rows, a highlighted column with a badge and a button per column. Phone-friendly cards or sideways scrolling, and five styles.',
			'<strong>Improve:</strong> Google fonts load only for a font you pick; the default fonts always come from the plugin.',
			'<strong>Improve:</strong> Safer Contact Form and Newsletter notifications, and section content is escaped when it is printed.',
			'<strong>Remove:</strong> The Template Library (its templates need the bBlocks plugin, which is no longer on WordPress.org). Pages you already built do not change.'
		],
	},
];
