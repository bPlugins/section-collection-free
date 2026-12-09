<?php
/**
 * Registry of data modules. Extend through the `bpsc_data_modules` filter.
 *
 * @package Section_Collection
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'BPSCDataRegistry' ) ) {
	class BPSCDataRegistry {
		/** @var BPSCDataModule[]|null */
		private static $modules = null;

		/** @return BPSCDataModule[] keyed by module key. */
		public static function all() {
			if ( null === self::$modules ) {
				$list          = apply_filters( 'bpsc_data_modules', [ new BPSCNewsletterModule(), new BPSCContactModule() ] );
				self::$modules = [];
				foreach ( (array) $list as $module ) {
					if ( $module instanceof BPSCDataModule ) {
						self::$modules[ $module->key() ] = $module;
					}
				}
			}
			return self::$modules;
		}

		/** @return BPSCDataModule|null */
		public static function get( $key ) {
			$all = self::all();
			return isset( $all[ $key ] ) ? $all[ $key ] : null;
		}

		/**
		 * Modules whose collecting block is not switched off on the dashboard
		 * Blocks page (option `bpscDisabledBlocks`, list of block names).
		 *
		 * @return BPSCDataModule[] keyed by module key.
		 */
		public static function active() {
			$disabled = (array) get_option( 'bpscDisabledBlocks', [] );
			return array_filter(
				self::all(),
				function ( $module ) use ( $disabled ) {
					$block = $module->block();
					return '' === $block || ! in_array( $block, $disabled, true );
				}
			);
		}

		/** @return bool */
		public static function isActive( $key ) {
			return isset( self::active()[ $key ] );
		}
	}
}
