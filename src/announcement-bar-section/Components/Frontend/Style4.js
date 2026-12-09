/**
 * Style 4 — Icon + two-line stacked (mobile-first).
 * Left icon SVG, headline + sub-line body, CTA button.
 * Stacked below on mobile, inline on desktop. Good for product announcements.
 */
import { __ } from '@wordpress/i18n';
import CountdownInline from '../Common/CountdownInline';
import { safeHref } from '../../../utils/security';

const Style4 = ( { attributes, onDismiss, isEditor } ) => {
	const { content, elements } = attributes;
	const { badgeText, message, btnText, btnUrl, btnNewTab } = content;
	const { isBadge, isMessage, isBtn, isDismissBtn, isCountdown } = elements;

	return (
		<section className="bpsc-ab-section bpsc-ab-style-4" role="banner" aria-label={ __( 'Announcement', 'section-collection' ) }>
			<div className="bpsc-ab-inner">
				<div className="bpsc-ab-icon-wrap" aria-hidden="true">
					<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
						<path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
					</svg>
				</div>

				<div className="bpsc-ab-body">
					{ isBadge && badgeText && (
						<span className="bpsc-ab-badge">{ badgeText }</span>
					) }
					{ isMessage && message && (
						<span className="bpsc-ab-message">{ message }</span>
					) }
					{ isCountdown && (
						<CountdownInline attributes={ attributes } />
					) }
				</div>

				<div className="bpsc-ab-actions">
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
				</div>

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

export default Style4;
