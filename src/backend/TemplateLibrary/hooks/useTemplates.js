import { useState, useEffect } from 'react';

import { useWPAjax } from '../../../../../bpl-tools/hooks';
import { nonce } from '../utils/config';

// Fetches the paginated, filtered template list (the grid).
const useTemplates = ( type = 'patterns', category = 'all', pageNumber = 1, search = '' ) => {
	const src = search.split( ' ' ).join( ',' );

	const { data = null, saveData, refetch, isLoading } = useWPAjax(
		'bpsc_templates',
		{ _wpnonce: nonce, type, category, pageNumber, search: src },
		false
	);

	useEffect( () => {
		refetch();
	}, [] );

	const [ templates, setTemplates ] = useState( [] );
	const [ totalCount, setTotalCount ] = useState( 0 );

	useEffect( () => {
		saveData( { type, category, pageNumber, search: src } );
	}, [ type, category, pageNumber, search ] );

	useEffect( () => {
		if ( data ) {
			setTemplates( data?.patterns || [] );
			setTotalCount( parseInt( data?.count ) || 0 );
		}
	}, [ data ] );

	return { templates, totalCount, isLoading };
};

export default useTemplates;
