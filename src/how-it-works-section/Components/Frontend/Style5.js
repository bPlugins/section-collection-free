// Style 5 — Vertical Timeline with Screenshot Previews (onboarding / tutorial)
// Single left-aligned vertical timeline. Each step node has a title, description,
// and an optional image/screenshot card that floats to the right on desktop.
// Step number is a filled circle on the vertical line.
// Connectors are the vertical line segments. Ideal for onboarding sequences.
import { renderIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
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
		<section className="bpsc-hiw-section bpsc-hiw-style-5">
			<div className="bpsc-hiw-container">

				{ /* Section header */ }
				<header className="bpsc-hiw-header bpsc-hiw-s5-header">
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

				{ /* Vertical timeline steps */ }
				{ steps.length > 0 && (
					<div className="bpsc-hiw-steps bpsc-hiw-s5-timeline">

						{ steps.map( ( step, idx ) => (
							<div key={ step.id || idx } className="bpsc-hiw-s5-step">

								{ /* Timeline left column: number node + vertical line */ }
								<div className="bpsc-hiw-s5-left-col">
									<div
										className="bpsc-hiw-number-badge bpsc-hiw-s5-node"
										style={ { backgroundColor: accent, borderColor: accent } }
									>
										{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
									</div>
									{ idx < steps.length - 1 && (
										<div
											className="bpsc-hiw-s5-line-segment"
											style={ { borderLeftColor: `${ accent }40` } }
											aria-hidden="true"
										/>
									) }
								</div>

								{ /* Step content */ }
								<div className="bpsc-hiw-s5-content">
									<div className="bpsc-hiw-s5-text-block">
										{ step.icon && (
											<div
												className="bpsc-hiw-icon-wrap bpsc-hiw-s5-icon-wrap"
												style={ { backgroundColor: `${ accent }1a` } }
											>
												<span className="bpsc-hiw-icon" style={ { color: accent } } aria-hidden="true">
													{ renderIcon( step.icon ) }
												</span>
											</div>
										) }

										{ step.title && (
											<h3 className="bpsc-hiw-step-title">{ step.title }</h3>
										) }

										{ step.description && (
											<p className="bpsc-hiw-step-desc">{ step.description }</p>
										) }

										{ step.linkUrl && step.linkLabel && (
											<a
												href={ safeHref( step.linkUrl ) }
												className="bpsc-hiw-step-link"
												style={ { color: accent } }
											>
												{ step.linkLabel }
												<span className="bpsc-hiw-step-link-arrow" aria-hidden="true">
													{ arrowRightIcon }
												</span>
											</a>
										) }
									</div>

									{ /* Screenshot preview floats right */ }
									{ step.image?.url && (
										<div className="bpsc-hiw-s5-screenshot-card">
											<img
												src={ step.image.url }
												alt={ step.image.alt || step.title }
												className="bpsc-hiw-step-img bpsc-hiw-s5-img"
												loading="lazy"
											/>
										</div>
									) }
								</div>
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

export default Style5;
