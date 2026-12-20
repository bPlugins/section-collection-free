<?php

if (! defined('ABSPATH')) {
    exit;
}

if (! defined('BPSC_FS_LITE_SLUG')) {
    define('BPSC_FS_LITE_SLUG', 'bblocksdk');
}

if (! defined('BPSC_FS_LITE_VERSION')) {
    define('BPSC_FS_LITE_VERSION', '2.12.0'); // wordpress.org: a fixed version, never time().
}

if (! defined('BPSC_FS_LITE_DIR')) {
    define('BPSC_FS_LITE_DIR', plugin_dir_path(__FILE__));
}
