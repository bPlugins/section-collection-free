// Persists an in-flight template import across an editor reload.
//
// When bBlocks has to be installed/activated mid-session, its block types are
// not registered in the already-loaded editor, so inserting immediately would
// yield invalid blocks. Instead we stash the chosen template, reload the editor
// (so bBlocks' blocks register), then auto-resume the import on the next load.

const KEY = 'scTemplateLibraryPendingImport';

export const setPendingImport = ( payload ) => {
	try {
		window.sessionStorage.setItem( KEY, JSON.stringify( payload ) );
	} catch ( e ) {
		// sessionStorage unavailable — non-fatal, the user can re-import manually.
	}
};

export const getPendingImport = () => {
	try {
		const raw = window.sessionStorage.getItem( KEY );
		return raw ? JSON.parse( raw ) : null;
	} catch ( e ) {
		return null;
	}
};

export const clearPendingImport = () => {
	try {
		window.sessionStorage.removeItem( KEY );
	} catch ( e ) {
		// no-op
	}
};
