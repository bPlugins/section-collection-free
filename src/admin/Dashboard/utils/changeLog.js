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
	{
		version: '2.1.0 - 9 December, 2026',
		type: 'update',
		list: [
			'<strong>Improve:</strong> Safer styles — colours, sizes, fonts and other style values from section settings are checked before they go into the page.',
			'<strong>Improve:</strong> Default and preset images, and the default fonts of six sections, now ship with the plugin instead of loading from other websites.',
			'<strong>Improve:</strong> Every text in the editor and this dashboard can now be translated.',
			'<strong>Improve:</strong> The dashboard no longer hides other admin notices or loads Google Fonts, and demos open in a new tab.',
			'<strong>Remove:</strong> The Black Friday deal page, offer card and Plugins-page link (the sale has ended).'
		],
	},
	{
		version: '2.0.19 - 2 December, 2026',
		type: 'new',
		list: [
			'<strong>New:</strong> Product Grid Section (free, needs WooCommerce) — shows your store products as a card grid with image (optional hover image), sale and out-of-stock badges, category, title, star rating, price, short description and a working Add to cart button. Pick latest, featured, on sale, best selling, top rated, a category or hand-picked products, set columns per device, and choose from five styles. The section only appears when WooCommerce is active.',
			'<strong>New:</strong> Black Friday deal page under Section Collection (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.'
		],
	},
];
