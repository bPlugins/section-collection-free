import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import './TemplateLibrary.scss';
import Modal from './Modal/Modal';
import useTemplatesMain from './hooks/useTemplatesMain';
import useTemplates from './hooks/useTemplates';
import useBBlocks from './hooks/useBBlocks';
import { libraryIcon } from './utils/icons';

const PER_PAGE = 9;

const TemplateLibrary = () => {
	const [ show, setShow ] = useState( false );
	const [ type, setType ] = useState( 'pages' );
	const [ category, setCategory ] = useState( 'all' );
	const [ access, setAccess ] = useState( 'all' ); // all | free | pro (client-side, combines with category)
	const [ pageNumber, setPageNumber ] = useState( 1 );
	const [ search, setSearch ] = useState( '' );
	const [ templates, setTemplates ] = useState( [] );

	// "free" is NOT a real category (e.g. the Pages taxonomy has only `pro`);
	// free === "not tagged pro". So only `pro` is ever queried server-side — it
	// exists for both Patterns & Pages and is rare, so a server query keeps the
	// grid full. Everything else queries the content category (or all) and the
	// access filter is applied client-side in the grid.
	const effectiveCategory = 'all' !== category ? category : ( 'pro' === access ? 'pro' : 'all' );

	const { main, isLoading: mainLoading } = useTemplatesMain( type );
	const { templates: fetched, totalCount, isLoading: templatesLoading } = useTemplates( type, effectiveCategory, pageNumber, search );

	// Site-wide bBlocks dependency (shared across every Import button).
	const bblocks = useBBlocks();

	// Accumulate pages for "Load More". A page-1 result replaces; later pages append.
	useEffect( () => {
		setTemplates( ( prev ) => ( pageNumber === 1 ? fetched : [ ...prev, ...fetched ] ) );
	}, [ fetched ] );

	const hasMore = PER_PAGE * pageNumber < totalCount;

	return (
		<>
			<button className="scTemplateLibraryButton" onClick={ () => setShow( true ) } type="button">
				{ libraryIcon }
				<span>{ __( 'Template Library', 'section-collection' ) }</span>
			</button>

			<Modal
				{ ...{
					show,
					setShow,
					main,
					mainLoading,
					templates,
					setTemplates,
					totalCount,
					templatesLoading,
					type,
					setType,
					category,
					setCategory,
					access,
					setAccess,
					pageNumber,
					setPageNumber,
					search,
					setSearch,
					hasMore,
					perPage: PER_PAGE,
					bblocks,
				} }
			/>
		</>
	);
};

export default TemplateLibrary;
