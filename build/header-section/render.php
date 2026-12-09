<?php
/**
 * Header Section - server-side shell.
 *
 * The header itself is drawn by React (shared with the editor), but a header is
 * above the fold, so this file adds what a pure client render cannot:
 *  1. a reserved-height rule so nothing jumps when React mounts (no layout shift),
 *  2. a <noscript> navigation so crawlers and no-JS visitors still get the links,
 *  3. runtime data (site logo / name, search action and, for the "WordPress menu"
 *     source, the resolved menu items). Nothing here depends on the visitor, so
 *     full-page caches stay safe; the current page is highlighted in the browser.
 *
 * @package SectionCollection
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Sanitise a CSS length (px / rem / em / % / vw / vh) before it goes into a rule.
 *
 * @param mixed  $value    Raw value.
 * @param string $fallback Used when the value is not a plain length.
 * @return string
 */
$bpsc_h_len = static function ( $value, $fallback = '0px' ) {
	$value = trim( (string) $value );
	if ( preg_match( '/^-?\d*\.?\d+(px|rem|em|%|vw|vh)?$/', $value ) ) {
		return preg_match( '/^-?\d*\.?\d+$/', $value ) ? $value . 'px' : $value;
	}
	return $fallback;
};

$bpsc_h_attr = static function ( $key, $default = array() ) use ( $attributes ) {
	return isset( $attributes[ $key ] ) && is_array( $attributes[ $key ] ) ? $attributes[ $key ] : $default;
};

$bpsc_h_id       = wp_unique_id( 'bpscHeaderSection-' );
$bpsc_h_theme    = isset( $attributes['themeStyle']['theme'] ) ? sanitize_key( $attributes['themeStyle']['theme'] ) : 'style-1';
$bpsc_h_content  = $bpsc_h_attr( 'content' );
$bpsc_h_elements = $bpsc_h_attr( 'elements' );
$bpsc_h_behavior = $bpsc_h_attr( 'behavior' );
$bpsc_h_layout   = $bpsc_h_attr( 'layout' );
$bpsc_h_source   = $bpsc_h_attr( 'menuSource' );
$bpsc_h_topbar   = $bpsc_h_attr( 'topBar' );
$bpsc_h_use_wp   = isset( $bpsc_h_source['type'] ) && 'wordpress' === $bpsc_h_source['type'];
$bpsc_h_home     = home_url( '/' );

/* -------------------------------------------------------
 * Runtime data handed to the React app.
 * ------------------------------------------------------- */
$bpsc_h_runtime = array(
	'homeUrl'      => esc_url_raw( $bpsc_h_home ),
	'siteName'     => wp_strip_all_tags( get_bloginfo( 'name' ) ),
	'searchAction' => esc_url_raw( $bpsc_h_home ),
	'siteLogo'     => array(
		'url' => '',
		'alt' => '',
	),
	'menuItems'    => array(),
);

$bpsc_h_logo_id = (int) get_theme_mod( 'custom_logo' );
if ( $bpsc_h_logo_id ) {
	$bpsc_h_logo_url = wp_get_attachment_image_url( $bpsc_h_logo_id, 'full' );
	if ( $bpsc_h_logo_url ) {
		$bpsc_h_runtime['siteLogo'] = array(
			'url' => esc_url_raw( $bpsc_h_logo_url ),
			'alt' => wp_strip_all_tags( (string) get_post_meta( $bpsc_h_logo_id, '_wp_attachment_image_alt', true ) ),
		);
	}
}

$bpsc_h_flat = array();
if ( $bpsc_h_use_wp && ! empty( $bpsc_h_source['menuId'] ) ) {
	$bpsc_h_menu_items = wp_get_nav_menu_items( (int) $bpsc_h_source['menuId'] );
	if ( is_array( $bpsc_h_menu_items ) ) {
		foreach ( $bpsc_h_menu_items as $bpsc_h_item ) {
			$bpsc_h_flat[] = array(
				'id'          => (int) $bpsc_h_item->ID,
				'parent'      => (int) $bpsc_h_item->menu_item_parent,
				'title'       => html_entity_decode( wp_strip_all_tags( (string) $bpsc_h_item->title ), ENT_QUOTES, 'UTF-8' ),
				'url'         => esc_url_raw( (string) $bpsc_h_item->url ),
				'target'      => '_blank' === $bpsc_h_item->target ? '_blank' : '',
				'rel'         => sanitize_text_field( (string) $bpsc_h_item->xfn ),
				'classes'     => array_values( array_filter( array_map( 'sanitize_html_class', (array) $bpsc_h_item->classes ) ) ),
				'description' => wp_strip_all_tags( (string) $bpsc_h_item->description ),
				'current'     => ! empty( $bpsc_h_item->current ),
			);
		}
	}
	$bpsc_h_runtime['menuItems'] = $bpsc_h_flat;
}

$bpsc_h_attributes             = $attributes;
$bpsc_h_attributes['_runtime'] = $bpsc_h_runtime;

/* -------------------------------------------------------
 * Reserved height (no layout shift while React mounts).
 * Mirrors the CSS in Components/Common/Style.js + style.scss:
 * inner row height by device (<=640 mobile, <=1024 tablet), top bar 40px,
 * style-2's second row 52px (only above the mobile-menu breakpoint),
 * band margins and the bottom border.
 * ------------------------------------------------------- */
$bpsc_h_bp = isset( $bpsc_h_behavior['mobileBreakpoint'] ) ? max( 320, (int) $bpsc_h_behavior['mobileBreakpoint'] ) : 1024;

$bpsc_h_has_contact = ! empty( $bpsc_h_elements['isTopBarContact'] ) && ! empty( $bpsc_h_topbar['contact'] );
$bpsc_h_has_social  = ! empty( $bpsc_h_elements['isTopBarSocial'] ) && ! empty( $attributes['social'] );
$bpsc_h_has_ann     = ! empty( $bpsc_h_elements['isAnnouncement'] ) && ! empty( $bpsc_h_topbar['announcement']['text'] );
$bpsc_h_topbar_on   = ! empty( $bpsc_h_elements['isTopBar'] );

$bpsc_h_border = isset( $attributes['borderBottom']['width'] ) ? $bpsc_h_len( $attributes['borderBottom']['width'], '0px' ) : '0px';

$bpsc_h_reserve = static function ( $device, $collapsed ) use ( $bpsc_h_len, $bpsc_h_layout, $bpsc_h_theme, $bpsc_h_elements, $bpsc_h_topbar_on, $bpsc_h_has_contact, $bpsc_h_has_social, $bpsc_h_has_ann, $bpsc_h_border, $attributes ) {
	$defaults = array(
		'desktop' => '80px',
		'tablet'  => '72px',
		'mobile'  => '64px',
	);
	$parts    = array( $bpsc_h_len( $bpsc_h_layout['height'][ $device ] ?? '', $defaults[ $device ] ) );

	if ( $bpsc_h_topbar_on && ( $collapsed ? ( $bpsc_h_has_ann || ( $bpsc_h_has_social && ( ! isset( $bpsc_h_elements['isSocialMobile'] ) || ! empty( $bpsc_h_elements['isSocialMobile'] ) ) ) ) : ( $bpsc_h_has_contact || $bpsc_h_has_social || $bpsc_h_has_ann ) ) ) {
		$parts[] = '40px';
	}
	if ( 'style-2' === $bpsc_h_theme && ! $collapsed && ! empty( $bpsc_h_elements['isMenu'] ) ) {
		$parts[] = '52px';
	}
	$margin = isset( $attributes['sectionMargin'][ $device ] ) && is_array( $attributes['sectionMargin'][ $device ] ) ? $attributes['sectionMargin'][ $device ] : array();
	$parts[] = $bpsc_h_len( $margin['top'] ?? '0', '0px' );
	$parts[] = $bpsc_h_len( $margin['bottom'] ?? '0', '0px' );
	$parts[] = $bpsc_h_border;

	return 'calc(' . implode( ' + ', $parts ) . ')';
};

$bpsc_h_css       = '';
$bpsc_h_sel       = '#' . $bpsc_h_id;
$bpsc_h_transp    = ! empty( $bpsc_h_behavior['transparent']['enabled'] );
$bpsc_h_spacer    = ! empty( $bpsc_h_behavior['transparent']['spacer'] );
$bpsc_h_no_hold   = $bpsc_h_transp && ! $bpsc_h_spacer;
$bpsc_h_edges     = array_values( array_unique( array( 640, 1024, $bpsc_h_bp ) ) );
sort( $bpsc_h_edges );

if ( $bpsc_h_no_hold ) {
	$bpsc_h_css .= $bpsc_h_sel . '{min-height:0}';
} else {
	$bpsc_h_lo = 0;
	foreach ( $bpsc_h_edges as $bpsc_h_hi ) {
		$bpsc_h_device    = $bpsc_h_hi <= 640 ? 'mobile' : ( $bpsc_h_hi <= 1024 ? 'tablet' : 'desktop' );
		$bpsc_h_collapsed = $bpsc_h_hi <= $bpsc_h_bp;
		$bpsc_h_cond      = ( $bpsc_h_lo ? '(min-width:' . ( $bpsc_h_lo + 1 ) . 'px) and ' : '' ) . '(max-width:' . $bpsc_h_hi . 'px)';
		$bpsc_h_css      .= '@media ' . $bpsc_h_cond . '{' . $bpsc_h_sel . '{min-height:' . $bpsc_h_reserve( $bpsc_h_device, $bpsc_h_collapsed ) . '}}';
		$bpsc_h_lo        = $bpsc_h_hi;
	}
	$bpsc_h_css .= '@media (min-width:' . ( $bpsc_h_lo + 1 ) . 'px){' . $bpsc_h_sel . '{min-height:' . $bpsc_h_reserve( 'desktop', false ) . '}}';
}

// First-paint background for a plain, edge-to-edge bar (skipped for the floating style or the transparent mode).
$bpsc_h_bg    = isset( $attributes['background']['color'] ) ? (string) $attributes['background']['color'] : '';
$bpsc_h_plain = ! $bpsc_h_transp && empty( $attributes['sectionRadius'] ) && isset( $attributes['background']['type'] ) && 'solid' === $attributes['background']['type'];
if ( $bpsc_h_plain && preg_match( '/^(#[0-9a-f]{3,8}|rgba?\([\d\s,.%]+\)|hsla?\([\d\s,.%deg]+\))$/i', $bpsc_h_bg ) ) {
	$bpsc_h_css .= $bpsc_h_sel . '{background-color:' . $bpsc_h_bg . '}';
}

// Hide the classic theme's own header (front end only). Each selector gets
// :not(#id) and :not(:has(#id)) appended, so the rule can never hide this block
// itself or any ancestor that contains it (e.g. a block theme's header template part).
// Browsers without :has() drop the whole rule, which is the safe outcome.
$bpsc_h_hide = ! isset( $attributes['compat']['hideThemeHeader'] ) || ! empty( $attributes['compat']['hideThemeHeader'] );
if ( $bpsc_h_hide ) {
	$bpsc_h_raw_sel = isset( $attributes['compat']['themeHeaderSelector'] ) ? (string) $attributes['compat']['themeHeaderSelector'] : '#masthead, .site-header';
	$bpsc_h_parts   = array();
	foreach ( explode( ',', preg_replace( '/[^a-zA-Z0-9\s,.#_>\-]/', '', $bpsc_h_raw_sel ) ) as $bpsc_h_part ) {
		$bpsc_h_part = trim( $bpsc_h_part );
		if ( '' !== $bpsc_h_part ) {
			$bpsc_h_parts[] = $bpsc_h_part . ':not(#' . $bpsc_h_id . '):not(:has(#' . $bpsc_h_id . '))';
		}
	}
	if ( $bpsc_h_parts ) {
		$bpsc_h_css .= implode( ',', $bpsc_h_parts ) . '{display:none!important}';
	}
}

/* -------------------------------------------------------
 * <noscript> fallback navigation (crawlable links, no JS needed).
 * ------------------------------------------------------- */
$bpsc_h_render_list = null;
$bpsc_h_render_list = static function ( $items ) use ( &$bpsc_h_render_list, $bpsc_h_home ) {
	$out = '';
	foreach ( (array) $items as $item ) {
		$label = isset( $item['label'] ) ? (string) $item['label'] : '';
		if ( '' === $label ) {
			continue;
		}
		$url = isset( $item['url'] ) ? trim( (string) $item['url'] ) : '';
		if ( '/' === $url ) {
			$url = $bpsc_h_home;
		}
		$out .= '<li>';
		if ( '' !== $url && '#' !== $url ) {
			$out .= '<a href="' . esc_url( $url ) . '">' . esc_html( $label ) . '</a>';
		} else {
			$out .= '<span>' . esc_html( $label ) . '</span>';
		}
		if ( ! empty( $item['children'] ) && is_array( $item['children'] ) ) {
			$out .= '<ul>' . $bpsc_h_render_list( $item['children'] ) . '</ul>';
		}
		$out .= '</li>';
	}
	return $out;
};

$bpsc_h_noscript_items = array();
if ( $bpsc_h_use_wp ) {
	$bpsc_h_by_parent = array();
	foreach ( $bpsc_h_flat as $bpsc_h_row ) {
		$bpsc_h_by_parent[ $bpsc_h_row['parent'] ][] = $bpsc_h_row;
	}
	$bpsc_h_build = null;
	$bpsc_h_build = static function ( $parent ) use ( &$bpsc_h_build, $bpsc_h_by_parent ) {
		$list = array();
		foreach ( $bpsc_h_by_parent[ $parent ] ?? array() as $row ) {
			$list[] = array(
				'label'    => $row['title'],
				'url'      => $row['url'],
				'children' => $bpsc_h_build( $row['id'] ),
			);
		}
		return $list;
	};
	$bpsc_h_noscript_items = $bpsc_h_build( 0 );
} elseif ( ! empty( $attributes['menuItems'] ) ) {
	$bpsc_h_noscript_items = $attributes['menuItems'];
}

$bpsc_h_nav_label = ! empty( $attributes['navAriaLabel'] ) ? (string) $attributes['navAriaLabel'] : __( 'Primary', 'section-collection' );
?>
<style><?php echo wp_strip_all_tags( $bpsc_h_css ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- selectors are allowlisted and every value is sanitised above; tags are stripped. ?></style>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $bpsc_h_id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $bpsc_h_attributes ) ); ?>"
>
	<?php if ( ! empty( $bpsc_h_elements['isMenu'] ) && $bpsc_h_noscript_items ) : ?>
		<noscript>
			<nav aria-label="<?php echo esc_attr( $bpsc_h_nav_label ); ?>">
				<ul><?php echo wp_kses_post( $bpsc_h_render_list( $bpsc_h_noscript_items ) ); ?></ul>
			</nav>
		</noscript>
	<?php endif; ?>
</div>
