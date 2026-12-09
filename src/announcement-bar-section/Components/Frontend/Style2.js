/**
 * Style 2 — Countdown urgency bar.
 * Badge | message | HH:MM:SS inline countdown | CTA button | dismiss X.
 * Strong for flash sales and launch events.
 */
import { __ } from '@wordpress/i18n';
import CountdownInline from '../Common/CountdownInline';
import { safeHref } from '../../../utils/security';

const Style2 = ( { attributes, onDismiss, isEditor } ) => {
	const { content, elements } = attributes;
	const { badgeText, message, btnText, btnUrl, btnNewTab } = content;
	const { isBadge, isMessage, isBtn, isDismissBtn } = elements;

	return (
		<section className="bpsc-ab-section bpsc-ab-style-2" role="banner" aria-label={ __( 'Announcement', 'section-collection' ) }>
			<div className="bpsc-ab-inner">
				{ isBadge && badgeText && (
					<span className="bpsc-ab-badge">{ badgeText }</span>
				) }

				{ isMessage && message && (
					<span className="bpsc-ab-message">{ message }</span>
				) }

				{ /* Countdown is always shown in Style 2 */ }
				<CountdownInline attributes={ attributes } />

				{ isBtn && btnText && (
					<a
						href={ safeHref( btnUrl || '#' ) }
						className="bpsc-ab-btn"
						target={ btnNewTab ? '_blank' : '_self' }
						rel={ btnNewTab ? 'noopener noreferrer' : undefined }
					>
						{ btnText }
					</a>
				) }

				{ isDismissBtn && (
					<button
						className="bpsc-ab-dismiss"
						aria-label={ __( 'Dismiss announcement', 'section-collection' ) }
						onClick={ isEditor ? undefined : onDismiss }
						type="button"
					>
						<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
							<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
						</svg>
					</button>
				) }
			</div>
		</section>
	);
};

export default Style2;
