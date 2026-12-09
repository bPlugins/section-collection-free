// Style 3 — Dark Glassmorphism Cards (tech dark-mode preset)
// Self-contained dark navy preset (#0f172a). Each step is a frosted-glass
// card with a neon-accent step number badge, backdrop-filter blur, and a
// subtle glow on hover. Connector dots sit between cards.
import { renderIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';

const Style3 = ( { attributes } ) => {
	const { content, elements } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		steps = [],
		showConnectors,
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isSecondaryBtn } = elements || {};

	return (
		<section className="bpsc-hiw-section bpsc-hiw-style-3">
			<div className="bpsc-hiw-container bpsc-hiw-s3-container">

				{ /* Ambient glow */ }
				<div className="bpsc-hiw-s3-glow" aria-hidden="true" />

				{ /* Section header */ }
				<header className="bpsc-hiw-header bpsc-hiw-s3-header">
					{ isBadge && badgeText && (
						<div className="bpsc-hiw-badge-wrap">
							<span className="bpsc-hiw-badge bpsc-hiw-s3-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-hiw-title bpsc-hiw-s3-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-hiw-subtitle bpsc-hiw-s3-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Steps row */ }
				{ steps.length > 0 && (
					<div className="bpsc-hiw-steps bpsc-hiw-s3-steps">
						{ steps.map( ( step, idx ) => (
							<div key={ step.id || idx } className="bpsc-hiw-step-wrap bpsc-hiw-s3-step-wrap">

								{ /* Step card */ }
								<div className="bpsc-hiw-card bpsc-hiw-s3-card">
									<div className="bpsc-hiw-number-badge bpsc-hiw-s3-number">
										{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
									</div>

									{ step.icon && (
										<div className="bpsc-hiw-icon-wrap bpsc-hiw-s3-icon-wrap">
											<span className="bpsc-hiw-icon bpsc-hiw-s3-icon" aria-hidden="true">
												{ renderIcon( step.icon ) }
											</span>
										</div>
									) }

									{ step.title && (
										<h3 className="bpsc-hiw-step-title bpsc-hiw-s3-step-title">{ step.title }</h3>
									) }

									{ step.description && (
										<p className="bpsc-hiw-step-desc bpsc-hiw-s3-step-desc">{ step.description }</p>
									) }

									{ step.image?.url && (
										<div className="bpsc-hiw-step-img-wrap bpsc-hiw-s3-img-wrap">
											<img
												src={ step.image.url }
												alt={ step.image.alt || step.title }
												className="bpsc-hiw-step-img"
												loading="lazy"
											/>
										</div>
									) }

									{ step.linkUrl && step.linkLabel && (
										<a
											href={ safeHref( step.linkUrl ) }
											className="bpsc-hiw-step-link bpsc-hiw-s3-step-link"
										>
											{ step.linkLabel }
											<span className="bpsc-hiw-step-link-arrow" aria-hidden="true">
												{ arrowRightIcon }
											</span>
										</a>
									) }
								</div>

								{ /* Connector dots between cards */ }
								{ showConnectors && idx < steps.length - 1 && (
									<div className="bpsc-hiw-s3-connector" aria-hidden="true">
										<span className="bpsc-hiw-s3-dot" />
										<span className="bpsc-hiw-s3-dot" />
										<span className="bpsc-hiw-s3-dot" />
									</div>
								) }
							</div>
						) ) }
					</div>
				) }

				{ /* CTA area */ }
				{ showCta && ( ctaLabel || ( isSecondaryBtn && ctaSecondaryLabel ) ) && (
					<div className="bpsc-hiw-cta-wrap bpsc-hiw-s3-cta-wrap">
						{ ctaLabel && (
							<a
								href={ safeHref( ctaUrl || '#' ) }
								target={ ctaNewTab ? '_blank' : '_self' }
								rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-hiw-cta-btn bpsc-hiw-cta-primary bpsc-hiw-s3-cta-primary"
							>
								{ ctaLabel }
							</a>
						) }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<a
								href={ safeHref( ctaSecondaryUrl || '#' ) }
								target={ ctaSecondaryNewTab ? '_blank' : '_self' }
								rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-hiw-cta-btn bpsc-hiw-cta-secondary bpsc-hiw-s3-cta-secondary"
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

export default Style3;
