<?php
/**
 * Announcement Bar Section — server-side render.
 *
 * Computes the UTC Unix timestamp from the user-configured
 * countdownTarget so the frontend CountdownInline can start
 * immediately without any additional HTTP request.
 *
 * @package SectionCollection
 */

// Bail if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
require_once BPSC_DIR_PATH . 'includes/blocks/ssr-copy-helpers.php';

/* -------------------------------------------------------
 * Compute target Unix timestamp (UTC) from attributes.
 * ------------------------------------------------------- */
$bpsc_ab_countdown_target = isset( $attributes['content']['countdownTarget'] )
	? sanitize_text_field( $attributes['content']['countdownTarget'] )
	: '';

$bpsc_ab_target_ts = 0;

if ( $bpsc_ab_countdown_target ) {
	try {
		// Treat the datetime string as UTC (no timezone in the bar settings).
		$bpsc_ab_tz = new DateTimeZone( 'UTC' );
		$bpsc_ab_dt = new DateTime( $bpsc_ab_countdown_target, $bpsc_ab_tz );
		$bpsc_ab_target_ts = $bpsc_ab_dt->getTimestamp();
	} catch ( Exception $e ) {
		$bpsc_ab_target_ts = (int) strtotime( $bpsc_ab_countdown_target . ' UTC' );
		if ( ! $bpsc_ab_target_ts ) {
			$bpsc_ab_target_ts = 0;
		}
	}
}

/* -------------------------------------------------------
 * Merge runtime data into attributes passed to JS.
 * ------------------------------------------------------- */
$bpsc_ab_runtime_attributes             = $attributes;
$bpsc_ab_runtime_attributes['_runtime'] = array(
	'targetTs' => $bpsc_ab_target_ts,
);

$id = wp_unique_id( 'bpscAnnouncementBarSection-' );

// 2.1.3: plain-HTML copy of the Announcement Bar for crawlers (React replaces it on mount).
$bpsc_ssr_map = array(
	array( 'tag' => 'p', 'text' => 'content.badgeText', 'if' => array( 'elements.isBadge', 'themeStyle.theme!=style-3' ) ),
	array( 'tag' => 'p', 'text' => 'content.message', 'if' => 'elements.isMessage' ),
	array( 'tag' => 'a', 'url' => 'content.btnUrl', 'text' => 'content.btnText', 'tab' => 'content.btnNewTab', 'if' => 'elements.isBtn' ),
);
?>
<div
	<?php echo wp_kses_data( get_block_wrapper_attributes() ); ?>
	id="<?php echo esc_attr( $id ); ?>"
	data-attributes="<?php echo esc_attr( wp_json_encode( $bpsc_ab_runtime_attributes ) ); ?>"
><?php bpsc_ssr_print( $attributes, $bpsc_ssr_map ); ?></div>
