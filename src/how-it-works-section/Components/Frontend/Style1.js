// Style 1 — Horizontal Cards with Connector Line (SaaS default)
// Three or four step cards in a single row on a white/light background.
// Horizontal dashed or solid connector line with arrowhead between steps.
// Step number badge (filled circle, accent colour) top-left of each card.
// On mobile, steps collapse to a vertical single-column list.
import { renderIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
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
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	return (
		<section className="bpsc-hiw-section bpsc-hiw-style-1">
			<div className="bpsc-hiw-container">

				{ /* Section header */ }
				<header className="bpsc-hiw-header">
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

				{ /* Steps row */ }
				{ steps.length > 0 && (
					<div className="bpsc-hiw-steps bpsc-hiw-s1-steps">
						{ steps.map( ( step, idx ) => (
							<div key={ step.id || idx } className="bpsc-hiw-step-wrap bpsc-hiw-s1-step-wrap">

								{ /* Step card */ }
								<div className="bpsc-hiw-card bpsc-hiw-s1-card">
									<div
										className="bpsc-hiw-number-badge bpsc-hiw-s1-number"
										style={ { backgroundColor: accent } }
									>
										{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
									</div>

									{ step.icon && (
										<div
											className="bpsc-hiw-icon-wrap bpsc-hiw-s1-icon-wrap"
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

									{ step.image?.url && (
										<div className="bpsc-hiw-step-img-wrap">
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

								{ /* Connector — hidden after last step */ }
								{ showConnectors && idx < steps.length - 1 && (
									<div className="bpsc-hiw-connector bpsc-hiw-s1-connector" aria-hidden="true">
										<div className="bpsc-hiw-connector-line" />
										<div className="bpsc-hiw-connector-arrow" style={ { borderLeftColor: accent } } />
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

export default Style1;
