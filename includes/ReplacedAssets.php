<?php
/**
 * Old default pictures → their replacements, on the published page.
 *
 * 2.1.3 replaced the stock default photos (Pexels, Unsplash, Lorem Picsum) with CC0
 * photos from the WordPress Photo Directory (see assets/images/CREDITS.txt). Pages
 * saved earlier still hold the old file names, in block attributes or, for static
 * blocks such as Masonry Image Carousel, in the saved HTML. This filter swaps the old
 * file name for the new one in the block's HTML, so those pages keep their pictures
 * without being saved again. Only paths under images/defaults/ are touched (also in
 * JSON, where "/" is written "\/"). The editor does the same in src/utils/assets.js.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! class_exists( 'BPSCReplacedAssets' ) ) {
	/** Swaps replaced default pictures in rendered blocks. */
	class BPSCReplacedAssets {

		/** Old file name => new file name (both in assets/images/defaults/). */
		const MAP = array(
			'pexels-10047621.webp'                                  => 'cc0-orange-flower.webp',
			'pexels-10325024.webp'                                  => 'cc0-city-skyline.webp',
			'pexels-10717590.webp'                                  => 'cc0-rocky-coast.webp',
			'pexels-12779583.webp'                                  => 'cc0-forest-stream.webp',
			'pexels-12876446.webp'                                  => 'cc0-phone-in-hand.webp',
			'pexels-12902944.webp'                                  => 'cc0-laptop-screen.webp',
			'pexels-13061431.webp'                                  => 'cc0-grand-library.webp',
			'pexels-13620670.webp'                                  => 'cc0-sand-dunes.webp',
			'pexels-138903.webp'                                    => 'cc0-mountain-lake.webp',
			'pexels-14388759.webp'                                  => 'cc0-old-street.webp',
			'pexels-1449455.webp'                                   => 'cc0-city-lights-night.webp',
			'pexels-14553720.webp'                                  => 'cc0-code-monitor.webp',
			'pexels-15617534.webp'                                  => 'cc0-green-valley.webp',
			'pexels-285814.webp'                                    => 'cc0-laptop-website.webp',
			'pexels-326514.webp'                                    => 'cc0-laptop-dark.webp',
			'pexels-36633067.webp'                                  => 'cc0-milky-way.webp',
			'pexels-3850263.webp'                                   => 'cc0-phone-keyboard.webp',
			'pexels-6893890.webp'                                   => 'cc0-backlit-keyboard.webp',
			'pexels-6925033.webp'                                   => 'cc0-art-supplies.webp',
			'pexels-694424.webp'                                    => 'cc0-phone-red-case.webp',
			'pexels-7661590.webp'                                   => 'cc0-design-flatlay.webp',
			'pexels-8327684.webp'                                   => 'cc0-clock-face.webp',
			'pexels-brunxs-37779331-1-scaled.webp'                  => 'cc0-tropical-pool.webp',
			'pexels-jorge-runnacles-320379648-13681633-scaled.webp' => 'cc0-snowman.webp',
			'pexels-sergeispas-1151756-36295083-scaled.webp'        => 'cc0-blue-sky.webp',
			'picsum-400-250.webp'                                   => 'cc0-old-town-street.webp',
			'picsum-400-300-1.webp'                                 => 'cc0-bright-office.webp',
			'picsum-400-300.webp'                                   => 'cc0-red-classic-car.webp',
			'picsum-400-350.webp'                                   => 'cc0-coffee-cup.webp',
			'unsplash-photo-1500530855697-b586d89ba3.webp'          => 'cc0-desert-road.webp',
			'unsplash-photo-1501785888041-af3ef285b4.webp'          => 'cc0-turquoise-lake.webp',
			'unsplash-photo-1518779578993-ec3579fee3.webp'          => 'cc0-code-laptop.webp',
			'unsplash-photo-1521737604893-d14cc237f1.webp'          => 'cc0-office-building.webp',
			'unsplash-photo-1555066931-4365d14bab8c.webp'           => 'cc0-code-dark-laptop.webp',
			'unsplash-photo-1557838923-2985c318be48.webp'           => 'cc0-colorful-balls.webp',
			'unsplash-photo-1559027615-cd4628902d4a.webp'           => 'cc0-color-markers.webp',
			'unsplash-photo-1581291518633-83b4ebd1d8.webp'          => 'cc0-stationery.webp',
			'unsplash-premium-photo-1672116453118-59.webp'          => 'cc0-turquoise-lake.webp',
		);

		/** @var array|null strtr() pairs, built once. */
		private static $pairs = null;

		public static function init() {
			add_filter( 'render_block', array( __CLASS__, 'filter' ), 20, 1 );
		}

		/**
		 * @param string $html Block HTML.
		 * @return string
		 */
		public static function filter( $html ) {
			if ( ! is_string( $html ) || ( false === strpos( $html, 'images/defaults/' ) && false === strpos( $html, 'images\\/defaults\\/' ) ) ) {
				return $html;
			}
			if ( null === self::$pairs ) {
				self::$pairs = array();
				foreach ( self::MAP as $old => $new ) {
					self::$pairs[ 'images/defaults/' . $old ]     = 'images/defaults/' . $new;
					self::$pairs[ 'images\\/defaults\\/' . $old ] = 'images\\/defaults\\/' . $new;
				}
			}
			return strtr( $html, self::$pairs );
		}
	}

	BPSCReplacedAssets::init();
}
