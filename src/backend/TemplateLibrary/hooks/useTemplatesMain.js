import { useState, useEffect } from 'react';

import { useWPAjax } from '../../../../../bpl-tools/hooks';
import { nonce } from '../utils/config';

// Fetches the category taxonomy for the active template type (sidebar filters).
//
// Only ONE request fires per type — keyed on `type`, which runs on mount too.
// (A second untyped fetch here would default to `patterns` server-side and race
// the typed one; when it won, the Pages tab showed no categories.)
const useTemplatesMain = ( type ) => {
	const { data = null, saveData, isLoading } = useWPAjax( 'bpsc_templates_main', { _wpnonce: nonce }, false );

	useEffect( () => {
		saveData( { type } );
	}, [ type ] );

	const [ main, setMain ] = useState( {} );

	useEffect( () => {
		if ( data ) {
			setMain( data );
		}
	}, [ data ] );

	return { main, isLoading };
};

export default useTemplatesMain;
