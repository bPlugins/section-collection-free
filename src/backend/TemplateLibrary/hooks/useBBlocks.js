import { useState, useCallback } from 'react';

import { nonce, initialBBlocks } from '../utils/config';

// Manages the bBlocks plugin dependency: status + install/activate actions.
// Status is site-wide, so it is lifted to the library root and shared by every
// template's Import button.
const useBBlocks = () => {
	const [ status, setStatus ] = useState( initialBBlocks );

	const refresh = useCallback(
		() =>
			wp.ajax.post( 'bpsc_bblocks_status', { _wpnonce: nonce } ).then( ( res ) => {
				setStatus( res );
				return res;
			} ),
		[]
	);

	const install = useCallback(
		() =>
			wp.ajax.post( 'bpsc_install_bblocks', { _wpnonce: nonce } ).then( ( res ) => {
				setStatus( res );
				return res;
			} ),
		[]
	);

	const activate = useCallback(
		() =>
			wp.ajax.post( 'bpsc_activate_bblocks', { _wpnonce: nonce } ).then( ( res ) => {
				setStatus( res );
				return res;
			} ),
		[]
	);

	return { status, refresh, install, activate };
};

export default useBBlocks;
