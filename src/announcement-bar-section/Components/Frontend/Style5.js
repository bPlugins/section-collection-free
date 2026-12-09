/**
 * Style 5 — Dark / glass bar.
 * Semi-transparent dark background with a subtle border.
 * Designed for sites with hero images so the bar does not visually clash.
 */
import { __ } from '@wordpress/i18n';
import CountdownInline from '../Common/CountdownInline';
import { safeHref } from '../../../utils/security';

const Style5 = ( { attributes, onDismiss, isEditor } ) => {
	const { content, elements } = attributes;
	const { badgeText, message, btnText, btnUrl, btnNewTab } = content;
	const { isBadge, isMessage, isBtn, isDismissBtn, isCountdown } = elements;

	return (
		<section className="bpsc-ab-section bpsc-ab-style-5" role="banner" aria-label={ __( 'Announcement', 'section-collection' ) }>
			<div className="bpsc-ab-inner">
				{ isBadge && badgeText && (
					<span className="bpsc-ab-badge bpsc-ab-badge-outline">{ badgeText }</span>
				) }

				{ isMessage && message && (
					<span className="bpsc-ab-message">{ message }</span>
				) }

				{ isCountdown && (
					<CountdownInline attributes={ attributes } />
				) }

				{ isBtn && btnText && (
					<a
						href={ safeHref( btnUrl || '#' ) }
						className="bpsc-ab-btn bpsc-ab-btn-outline"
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

export default Style5;
