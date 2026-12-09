import { useEffect, useRef } from 'react';
import { __ } from '@wordpress/i18n';
import { Spinner } from '@wordpress/components';

import Sidebar from './Sidebar';
import Templates from './Templates';
import { logoUrl } from '../utils/config';
import { closeIcon } from '../utils/icons';

const TABS = [
	{ name: 'pages', title: __( 'Pages', 'section-collection' ) },
	{ name: 'patterns', title: __( 'Patterns', 'section-collection' ) },
];

const Modal = ( props ) => {
	const {
		show,
		setShow,
		setType,
		setCategory,
		setPageNumber,
		setTemplates,
		setSearch,
		type,
		templatesLoading,
		hasMore,
		bblocks,
	} = props;

	const contentRef = useRef();

	// Close on outside click + Escape.
	useEffect( () => {
		if ( ! show ) {
			return undefined;
		}
		const onDown = ( e ) => {
			if ( ! contentRef.current?.contains( e.target ) ) {
				setShow( false );
			}
		};
		const onKey = ( e ) => {
			if ( 'Escape' === e.key ) {
				setShow( false );
			}
		};
		document.addEventListener( 'mousedown', onDown );
		document.addEventListener( 'keydown', onKey );
		return () => {
			document.removeEventListener( 'mousedown', onDown );
			document.removeEventListener( 'keydown', onKey );
		};
	}, [ show ] );

	const selectType = ( name ) => {
		setType( name );
		setCategory( 'all' );
		setPageNumber( 1 );
		setTemplates( [] );
		setSearch( '' );
	};

	return (
		<div className={ `scTLModalOverlay ${ show ? 'isOpen' : '' }` } aria-hidden={ ! show }>
			<div ref={ contentRef } className="scTLModal" role="dialog" aria-modal="true">
				<header className="scTLHeader">
					<div className="scTLBrand">
						{ logoUrl ? <img src={ logoUrl } alt="" className="scTLBrandLogo" /> : null }
						<span className="scTLBrandName">{ __( 'Template Library', 'section-collection' ) }</span>
					</div>

					<nav className="scTLTabs">
						{ TABS.map( ( tab ) => (
							<button
								key={ tab.name }
								type="button"
								className={ `scTLTab ${ type === tab.name ? 'isActive' : '' }` }
								onClick={ () => selectType( tab.name ) }
							>
								{ tab.title }
							</button>
						) ) }
					</nav>

					<button type="button" className="scTLClose" onClick={ () => setShow( false ) } aria-label={ __( 'Close', 'section-collection' ) }>
						{ closeIcon }
					</button>
				</header>

				{ ! bblocks.status.active && (
					<div className="scTLNotice">
						{ __( 'These templates are built with bBlocks. Importing one will install & activate the free bBlocks plugin so the blocks render correctly.', 'section-collection' ) }
					</div>
				) }

				{ show && (
					<div className="scTLBody">
						<Sidebar { ...props } />

						<div className="scTLContent">
							<Templates { ...props } />

							<div className="scTLLoadMore">
								{ templatesLoading ? (
									<Spinner />
								) : (
									hasMore && (
										<button
											type="button"
											className="scTLBtn scTLBtnGhost"
											onClick={ () => setPageNumber( ( p ) => p + 1 ) }
										>
											{ __( 'Load More', 'section-collection' ) }
										</button>
									)
								) }
							</div>
						</div>
					</div>
				) }
			</div>
		</div>
	);
};

export default Modal;
