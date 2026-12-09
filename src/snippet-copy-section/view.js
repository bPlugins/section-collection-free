/**
 * Frontend interactivity for Snippet Copy Block.
 * Handles copy to clipboard, success feedback, and tooltips.
 */
import "./style.scss";

document.addEventListener( 'DOMContentLoaded', () => {
	const COPY_ICON =
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="snippet-copy-block__copy-icon"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
	const CHECK_ICON =
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="snippet-copy-block__copy-icon"><polyline points="20 6 9 17 4 12"/></svg>';
	const FEEDBACK_DELAY = 2000;

	/**
	 * Copies text to the clipboard with fallback for older browsers.
	 *
	 * @param {string} text The text to copy.
	 * @return {Promise<boolean>} Whether the copy succeeded.
	 */
	function copyToClipboard( text ) {
		if ( navigator.clipboard && navigator.clipboard.writeText ) {
			return navigator.clipboard
				.writeText( text )
				.then( () => true )
				.catch( () => fallbackCopy( text ) );
		}
		return Promise.resolve( fallbackCopy( text ) );
	}

	/**
	 * Fallback copy method using a temporary textarea.
	 *
	 * @param {string} text The text to copy.
	 * @return {boolean} Whether the copy succeeded.
	 */
	function fallbackCopy( text ) {
		const textarea = document.createElement( 'textarea' );
		textarea.value = text;
		textarea.setAttribute( 'readonly', '' );
		textarea.style.position = 'absolute';
		textarea.style.left = '-9999px';
		document.body.appendChild( textarea );
		textarea.select();
		let success = false;
		try {
			success = document.execCommand( 'copy' );
		} catch ( e ) {
			success = false;
		}
		document.body.removeChild( textarea );
		return success;
	}

	/**
	 * Shows success feedback on a copy button.
	 *
	 * @param {HTMLElement} button  The button element.
	 * @param {string}      label   The original label text.
	 */
	function showCopySuccess( button, label ) {
		const labelSpan = button.querySelector(
			'.snippet-copy-block__copy-label'
		);
		const iconSpan = button.querySelector(
			'.snippet-copy-block__copy-icon-wrap'
		);

		button.classList.add( 'is-copied' );

		if ( iconSpan ) {
			iconSpan.innerHTML = CHECK_ICON;
		}
		if ( labelSpan ) {
			labelSpan.textContent = 'Copied!';
		}



		/* Create and display toast on the card */
		const card = button.closest( '.snippet-copy-block__card' );
		if ( card ) {
			const existingToast = card.querySelector(
				'.snippet-copy-block__toast'
			);
			if ( existingToast ) {
				existingToast.remove();
			}
			const toast = document.createElement( 'div' );
			toast.className = 'snippet-copy-block__toast';
			toast.textContent = 'Copied!';
			card.appendChild( toast );
			setTimeout( () => {
				if ( toast.parentNode ) {
					toast.remove();
				}
			}, FEEDBACK_DELAY );
		}

		setTimeout( () => {
			button.classList.remove( 'is-copied' );
			if ( iconSpan ) {
				iconSpan.innerHTML = COPY_ICON;
			}
			if ( labelSpan ) {
				labelSpan.textContent = label;
			}

		}, FEEDBACK_DELAY );
	}

	/**
	 * Initializes a single block instance.
	 *
	 * @param {HTMLElement} block The block wrapper element.
	 */
	function initBlock( block ) {
		/* Individual copy buttons */
		const copyButtons = block.querySelectorAll(
			'.snippet-copy-block__copy-button'
		);
		copyButtons.forEach( ( button ) => {
			const snippetIndex = button.dataset.snippetIndex;
			const codeEl = block.querySelector(
				'.snippet-copy-block__code-content[data-snippet-index="' +
					snippetIndex +
					'"]'
			);
			if ( ! codeEl ) {
				return;
			}

			const labelSpan = button.querySelector(
				'.snippet-copy-block__copy-label'
			);
			const originalLabel = labelSpan
				? labelSpan.textContent
				: 'Copy';

			button.addEventListener( 'click', () => {
				const text = codeEl.textContent || '';
				copyToClipboard( text ).then( ( success ) => {
					if ( success ) {
						showCopySuccess( button, originalLabel );
					}
				} );
			} );
		} );

		/* Copy all button */
		const copyAllBtn = block.querySelector(
			'.snippet-copy-block__copy-all-button'
		);
		if ( copyAllBtn ) {
			const labelSpan = copyAllBtn.querySelector(
				'.snippet-copy-block__copy-label'
			);
			const originalLabel = labelSpan
				? labelSpan.textContent
				: 'Copy All';

			copyAllBtn.addEventListener( 'click', () => {
				const codeEls = block.querySelectorAll(
					'.snippet-copy-block__code-content'
				);
				const allText = Array.from( codeEls )
					.map( ( el ) => el.textContent || '' )
					.join( '\n\n' );
				copyToClipboard( allText ).then( ( success ) => {
					if ( success ) {
						const iconSpan = copyAllBtn.querySelector(
							'.snippet-copy-block__copy-icon-wrap'
						);
						copyAllBtn.classList.add( 'is-copied' );
						if ( iconSpan ) {
							iconSpan.innerHTML = CHECK_ICON;
						}
						if ( labelSpan ) {
							labelSpan.textContent = 'Copied All!';
						}
						setTimeout( () => {
							copyAllBtn.classList.remove( 'is-copied' );
							if ( iconSpan ) {
								iconSpan.innerHTML = COPY_ICON;
							}
							if ( labelSpan ) {
								labelSpan.textContent = originalLabel;
							}
						}, FEEDBACK_DELAY );
					}
				} );
			} );
		}
	}

	/* Initialize all block instances on the page */
	const blocks = document.querySelectorAll(
    ".wp-block-bpsc-snippet-copy-section",
  );
	blocks.forEach( initBlock );
} );
