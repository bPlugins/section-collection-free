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
	{
		version: '2.0.18 - 29 November, 2026',
		type: 'new',
		list: [
			'<strong>New:</strong> Blog Posts Section (free) — shows your latest posts as a card grid (1–4 columns) with image, category, title, excerpt, author, date, optional reading time and comments, a "View all posts" button and four styles. Choose how many posts and the order, and add, edit or trash posts right from the section in the editor.',
			'<strong>New:</strong> Gallery Section (free) — a photo gallery in grid, masonry, justified or featured layout with five styles. Opens images in a lightbox (arrows, keyboard, swipe), with optional filter tabs, a "Load more" button, captions and hover effects. Add images from the media library or by URL and drag to reorder.',
			'<strong>Fixed:</strong> Buttons and links in 22 sections (Header, Footer, Pricing Toggle, Contact Form, Donation Campaign, Team, Ticker and more) no longer get underlined by themes that underline every link, such as OceanWP.',
			'<strong>Fixed:</strong> After an update, sections now always load their newest styles (browsers and caching services could keep showing the old ones).'
		],
	},
];
