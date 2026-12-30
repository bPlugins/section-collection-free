// Style 4 — Numbered Icon Grid Minimal (5–6 step processes)
// Steps rendered as a responsive CSS grid (2-col on tablet, single-col on mobile).
// Each step: large outlined step number (enormous, light-grey, behind content as
// watermark), small accent icon, title, and description. No connector lines.
// Minimal, editorial feel.
import { __ } from '@wordpress/i18n';
import { renderIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		steps = [],
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isSecondaryBtn } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	return (
		<section className="bpsc-hiw-section bpsc-hiw-style-4">
			<div className="bpsc-hiw-container">

				{ /* Section header */ }
				<header className="bpsc-hiw-header bpsc-hiw-s4-header">
					{ isBadge && badgeText && (
						<div className="bpsc-hiw-badge-wrap">
							<span className="bpsc-hiw-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-hiw-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-hiw-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Steps grid */ }
				{ steps.length > 0 && (
					<div className="bpsc-hiw-steps bpsc-hiw-s4-grid">
						{ steps.map( ( step, idx ) => (
							<div key={ step.id || idx } className="bpsc-hiw-card bpsc-hiw-s4-card">

								{ /* Watermark number */ }
								<div className="bpsc-hiw-s4-watermark" aria-hidden="true">
									{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
								</div>

								{ /* Icon with accent border */ }
								{ step.icon && (
									<div
										className="bpsc-hiw-icon-wrap bpsc-hiw-s4-icon-wrap"
										style={ { backgroundColor: `${ accent }1a`, borderColor: `${ accent }33` } }
									>
										<span className="bpsc-hiw-icon" style={ { color: accent } } aria-hidden="true">
											{ renderIcon( step.icon ) }
										</span>
									</div>
								) }

								{ /* Step number visible label */ }
								<div
									className="bpsc-hiw-s4-step-num"
									style={ { color: accent } }
								>
									{ /* translators: %d is the step number */ }
									{ __( 'STEP', 'section-collection' ) }{ ' ' }{ idx + 1 }
								</div>

								{ step.title && (
									<h3 className="bpsc-hiw-step-title bpsc-hiw-s4-step-title">{ step.title }</h3>
								) }

								{ step.description && (
									<p className="bpsc-hiw-step-desc">{ step.description }</p>
								) }

								{ step.image?.url && (
									<div className="bpsc-hiw-step-img-wrap bpsc-hiw-s4-img-wrap">
										<img
											src={ step.image.url }
											alt={ step.image.alt || step.title }
											className="bpsc-hiw-step-img"
											loading="lazy"
										/>
									</div>
								) }
							</div>
						) ) }
					</div>
				) }

				{ /* CTA area */ }
				{ showCta && ( ctaLabel || ( isSecondaryBtn && ctaSecondaryLabel ) ) && (
					<div className="bpsc-hiw-cta-wrap">
						{ ctaLabel && (
							<a
								href={ safeHref( ctaUrl || '#' ) }
								target={ ctaNewTab ? '_blank' : '_self' }
								rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-hiw-cta-btn bpsc-hiw-cta-primary"
							>
								{ ctaLabel }
							</a>
						) }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<a
								href={ safeHref( ctaSecondaryUrl || '#' ) }
								target={ ctaSecondaryNewTab ? '_blank' : '_self' }
								rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-hiw-cta-btn bpsc-hiw-cta-secondary"
							>
								{ ctaSecondaryLabel }
							</a>
						) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style4;
