<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
$id = wp_unique_id( 'bpscFooterSection-' );

/*
 * view.js draws the footer with React in the browser. Search engines, AI shopping
 * crawlers and checkers that read the HTML without running JavaScript would see an
 * empty block, so the footer's text and links are printed here too, as plain HTML.
 * React replaces this markup when it mounts, so visitors see the footer exactly as
 * before. It is visually hidden (not display:none) to avoid a flash or layout shift.
 */
$bpsc_footer_url = static function ( $url ) {
	$url = preg_replace( '/[\x00-\x1F\x7F\x{200B}-\x{200D}\x{FEFF}]/u', '', (string) $url );
	$url = trim( (string) $url );
	if ( '' === $url || '#' === $url ) {
		return '';
	}
	return esc_url( $url, array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' ) );
};
$bpsc_footer_link = static function ( $link, $label = '' ) use ( $bpsc_footer_url ) {
	$href  = $bpsc_footer_url( $link['url'] ?? '' );
	$label = '' !== $label ? $label : (string) ( $link['label'] ?? '' );
	if ( '' === $href || '' === trim( $label ) ) {
		return '';
	}
	$new_tab = ! empty( $link['newTab'] );
	return sprintf(
		'<a href="%1$s"%2$s>%3$s</a>',
		$href,
		$new_tab ? ' target="_blank" rel="noopener noreferrer"' : '',
		esc_html( $label )
	);
};

$bpsc_el      = is_array( $attributes['elements'] ?? null ) ? $attributes['elements'] : array();
$bpsc_content = is_array( $attributes['content'] ?? null ) ? $attributes['content'] : array();
$bpsc_on      = static function ( $key ) use ( $bpsc_el ) {
	return ! empty( $bpsc_el[ $key ] );
};

$bpsc_theme = (string) ( $attributes['themeStyle']['theme'] ?? 'style-1' );
// Only Styles 3 and 4 show the heading strip and CTA; Style 2 flattens the columns
// (no column headings). Mirror that so crawlers get only what visitors see.
$bpsc_has_heading = in_array( $bpsc_theme, array( 'style-3', 'style-4' ), true );
$bpsc_col_heads   = 'style-2' !== $bpsc_theme;

$bpsc_parts = array();

if ( $bpsc_on( 'isBrandName' ) && ! empty( $bpsc_content['brandName'] ) ) {
	$bpsc_parts[] = '<p>' . esc_html( $bpsc_content['brandName'] ) . '</p>';
}
if ( $bpsc_on( 'isTagline' ) && ! empty( $bpsc_content['tagline'] ) ) {
	$bpsc_parts[] = '<p>' . esc_html( $bpsc_content['tagline'] ) . '</p>';
}
foreach ( array( 'isHeading' => 'heading', 'isSubheading' => 'subheading' ) as $bpsc_toggle => $bpsc_key ) {
	$bpsc_text = $bpsc_has_heading && $bpsc_on( $bpsc_toggle ) ? trim( wp_strip_all_tags( (string) ( $bpsc_content[ $bpsc_key ] ?? '' ) ) ) : '';
	if ( '' !== $bpsc_text ) {
		$bpsc_parts[] = '<p>' . esc_html( html_entity_decode( $bpsc_text, ENT_QUOTES, 'UTF-8' ) ) . '</p>';
	}
}
if ( $bpsc_has_heading && $bpsc_on( 'isCta' ) && is_array( $attributes['cta'] ?? null ) ) {
	$bpsc_parts[] = $bpsc_footer_link( $attributes['cta'], (string) ( $attributes['cta']['text'] ?? '' ) );
}

if ( $bpsc_on( 'isColumns' ) && is_array( $attributes['columns'] ?? null ) ) {
	foreach ( $attributes['columns'] as $bpsc_column ) {
		$bpsc_items = array();
		foreach ( (array) ( $bpsc_column['links'] ?? array() ) as $bpsc_link ) {
			$bpsc_a = is_array( $bpsc_link ) ? $bpsc_footer_link( $bpsc_link ) : '';
			if ( '' !== $bpsc_a ) {
				$bpsc_items[] = '<li>' . $bpsc_a . '</li>';
			}
		}
		if ( $bpsc_items ) {
			$bpsc_heading = $bpsc_col_heads ? trim( (string) ( $bpsc_column['heading'] ?? '' ) ) : '';
			$bpsc_parts[] = ( '' !== $bpsc_heading ? '<p>' . esc_html( $bpsc_heading ) . '</p>' : '' ) . '<ul>' . implode( '', $bpsc_items ) . '</ul>';
		}
	}
}

if ( $bpsc_on( 'isSocial' ) && is_array( $attributes['social'] ?? null ) ) {
	$bpsc_items = array();
	foreach ( $attributes['social'] as $bpsc_link ) {
		if ( ! is_array( $bpsc_link ) ) {
			continue;
		}
		$bpsc_link['newTab'] = ! isset( $bpsc_link['newTab'] ) || false !== $bpsc_link['newTab'];
		$bpsc_a              = $bpsc_footer_link( $bpsc_link, ucfirst( (string) ( $bpsc_link['platform'] ?? '' ) ) );
		if ( '' !== $bpsc_a ) {
			$bpsc_items[] = '<li>' . $bpsc_a . '</li>';
		}
	}
	if ( $bpsc_items ) {
		$bpsc_parts[] = '<ul>' . implode( '', $bpsc_items ) . '</ul>';
	}
}

if ( $bpsc_on( 'isBottomBar' ) ) {
	if ( $bpsc_on( 'isLegalLinks' ) && is_array( $attributes['legalLinks'] ?? null ) ) {
		$bpsc_items = array();
		foreach ( $attributes['legalLinks'] as $bpsc_link ) {
			$bpsc_a = is_array( $bpsc_link ) ? $bpsc_footer_link( $bpsc_link ) : '';
			if ( '' !== $bpsc_a ) {
				$bpsc_items[] = '<li>' . $bpsc_a . '</li>';
			}
		}
		if ( $bpsc_items ) {
			$bpsc_parts[] = '<ul>' . implode( '', $bpsc_items ) . '</ul>';
		}
	}
	$bpsc_copy = (string) ( $bpsc_content['copyrightText'] ?? '' );
	if ( '' !== trim( $bpsc_copy ) ) {
		if ( $bpsc_on( 'isAutoYear' ) ) {
			$bpsc_copy = preg_replace( '/\{\s*year\s*\}/i', wp_date( 'Y' ), $bpsc_copy );
		}
		$bpsc_parts[] = '<p>' . esc_html( $bpsc_copy ) . '</p>';
	}
}

$bpsc_parts = array_filter( $bpsc_parts );
?>
<div <?php echo wp_kses_data( get_block_wrapper_attributes() ); ?> id='<?php echo esc_attr( $id ); ?>' data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'><?php
if ( $bpsc_parts ) {
	echo wp_kses(
		'<div class="bpsc-footer-ssr">' . implode( '', $bpsc_parts ) . '</div>',
		array(
			'div' => array( 'class' => true ),
			'p'   => array(),
			'ul'  => array(),
			'li'  => array(),
			'a'   => array(
				'href'   => true,
				'target' => true,
				'rel'    => true,
			),
		),
		array( 'http', 'https', 'mailto', 'tel', 'sms', 'ftp', 'ftps' )
	);
}
?></div>
