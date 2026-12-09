import { useState, useRef, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import importTemplate from '../utils/importTemplate';
import { setPendingImport } from '../utils/pendingImport';
import { plusIcon, downloadIcon, checkIcon } from '../utils/icons';

// One Import button per template, aware of the bBlocks dependency.
//
//   bBlocks active            → "Import"                 (insert immediately)
//   bBlocks installed, off    → "Activate bBlocks & Import"  (activate → reload → resume)
//   bBlocks not installed     → "Install bBlocks & Import"   (install → activate → reload → resume)
//
// Every template (Free or Pro) drives the same flow — the whole point of this
// modal is to get bBlocks installed. Pro templates are NOT gated behind a
// section-collection upsell here.
//
// Because a plugin activated mid-session has no registered block types in the
// already-loaded editor, the install/activate paths stash the template and
// reload so the import resumes cleanly against the real bBlocks blocks.
const ImportButton = ( { item, bblocks, setShow } ) => {
	const { ID, original_content: originalContent } = item;
	const bb = bblocks.status;

	const [ phase, setPhase ] = useState( 'idle' ); // idle | importing | activating | installing | error
	const [ progress, setProgress ] = useState( 0 );
	const [ label, setLabel ] = useState( '' );
	const creep = useRef( null );

	useEffect( () => () => clearInterval( creep.current ), [] );

	const startCreep = ( to ) => {
		clearInterval( creep.current );
		creep.current = setInterval( () => {
			setProgress( ( p ) => ( p < to ? p + Math.max( 1, Math.round( ( to - p ) / 12 ) ) : p ) );
		}, 220 );
	};
	const stopCreep = () => clearInterval( creep.current );

	const reloadAndResume = () => {
		setProgress( 100 );
		setLabel( __( 'Reloading editor…', 'section-collection' ) );
		setPendingImport( { id: ID, original_content: originalContent } );
		window.setTimeout( () => window.location.reload(), 350 );
	};

	const run = async () => {
		if ( phase !== 'idle' && phase !== 'error' ) {
			return;
		}

		try {
			// Already active → straight insert, no reload needed.
			if ( bb.active ) {
				setPhase( 'importing' );
				await importTemplate( originalContent );
				setShow( false );
				return;
			}

			// Installed but inactive → activate, then reload & resume.
			if ( bb.installed ) {
				setPhase( 'activating' );
				setProgress( 30 );
				setLabel( __( 'Activating bBlocks…', 'section-collection' ) );
				startCreep( 90 );
				await bblocks.activate();
				stopCreep();
				reloadAndResume();
				return;
			}

			// Not installed → install, activate, then reload & resume.
			setPhase( 'installing' );
			setProgress( 8 );
			setLabel( __( 'Downloading bBlocks…', 'section-collection' ) );
			startCreep( 65 );
			await bblocks.install();

			stopCreep();
			setProgress( 75 );
			setLabel( __( 'Activating bBlocks…', 'section-collection' ) );
			startCreep( 95 );
			await bblocks.activate();
			stopCreep();

			reloadAndResume();
		} catch ( err ) {
			stopCreep();
			setPhase( 'error' );
			setLabel( ( err && err.message ) || __( 'Something went wrong. Try again.', 'section-collection' ) );
		}
	};

	// --- Busy: progress bar --------------------------------------------------
	const busy = [ 'importing', 'installing', 'activating' ].includes( phase );
	if ( busy ) {
		return (
			<div className="scTLProgress">
				<div className="scTLProgressTrack">
					<div className="scTLProgressBar" style={ { width: `${ progress }%` } } />
				</div>
				<span className="scTLProgressLabel">{ phase === 'importing' ? __( 'Importing…', 'section-collection' ) : label }</span>
			</div>
		);
	}

	// --- Capability blocks ---------------------------------------------------
	if ( ! bb.installed && ! bb.canInstall ) {
		return (
			<span className="scTLImportBtn isDisabled" title={ __( 'Ask a site administrator to install the free bBlocks plugin.', 'section-collection' ) }>
				{ __( 'Requires bBlocks', 'section-collection' ) }
			</span>
		);
	}
	if ( bb.installed && ! bb.active && ! bb.canActivate ) {
		return (
			<span className="scTLImportBtn isDisabled" title={ __( 'Ask a site administrator to activate the bBlocks plugin.', 'section-collection' ) }>
				{ __( 'Activate bBlocks', 'section-collection' ) }
			</span>
		);
	}

	// --- Actionable states ---------------------------------------------------
	let icon = plusIcon;
	let text = __( 'Import', 'section-collection' );

	if ( ! bb.active ) {
		icon = bb.installed ? checkIcon : downloadIcon;
		text = bb.installed
			? __( 'Activate bBlocks & Import', 'section-collection' )
			: __( 'Install bBlocks & Import', 'section-collection' );
	}

	return (
		<button type="button" className={ `scTLImportBtn ${ phase === 'error' ? 'isError' : '' }` } onClick={ run } title={ phase === 'error' ? label : undefined }>
			{ icon }
			<span>{ phase === 'error' ? __( 'Retry', 'section-collection' ) : text }</span>
		</button>
	);
};

export default ImportButton;
