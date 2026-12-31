// Style 2 — Alternating Zigzag Split (editorial / agency)
// Steps alternate left-right: odd steps have text on the left and an optional
// screenshot/image on the right; even steps flip. A vertical timeline line
// runs down the center with step-number circles on it.
import { renderIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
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
		<section className="bpsc-hiw-section bpsc-hiw-style-2">
			<div className="bpsc-hiw-container">

				{ /* Section header */ }
				<header className="bpsc-hiw-header bpsc-hiw-s2-header">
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

				{ /* Zigzag steps */ }
				{ steps.length > 0 && (
					<div className="bpsc-hiw-steps bpsc-hiw-s2-steps">
						{ /* Vertical timeline line */ }
						<div className="bpsc-hiw-s2-timeline-line" aria-hidden="true" />

						{ steps.map( ( step, idx ) => {
							const isEven = idx % 2 === 1;
							return (
								<div
									key={ step.id || idx }
									className={ `bpsc-hiw-s2-step${ isEven ? ' bpsc-hiw-s2-step--reverse' : '' }` }
								>
									{ /* Text side */ }
									<div className="bpsc-hiw-s2-text-side">
										<div className="bpsc-hiw-s2-text-inner">
											<div
												className="bpsc-hiw-number-badge bpsc-hiw-s2-number"
												style={ { backgroundColor: accent } }
											>
												{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
											</div>

											{ step.icon && (
												<div
													className="bpsc-hiw-icon-wrap bpsc-hiw-s2-icon-wrap"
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
									</div>

									{ /* Timeline node */ }
									<div className="bpsc-hiw-s2-node-wrap">
										<div
											className="bpsc-hiw-s2-node"
											style={ { backgroundColor: accent, borderColor: accent } }
											aria-hidden="true"
										>
											{ step.number || String( idx + 1 ).padStart( 2, '0' ) }
										</div>
									</div>

									{ /* Image side */ }
									<div className="bpsc-hiw-s2-image-side">
										{ step.image?.url ? (
											<div className="bpsc-hiw-s2-img-wrap">
												<img
													src={ step.image.url }
													alt={ step.image.alt || step.title }
													className="bpsc-hiw-step-img bpsc-hiw-s2-img"
													loading="lazy"
												/>
											</div>
										) : (
											<div
												className="bpsc-hiw-s2-img-placeholder"
												style={ { backgroundColor: `${ accent }0d`, borderColor: `${ accent }33` } }
											>
												{ step.icon && (
													<span className="bpsc-hiw-s2-placeholder-icon" style={ { color: `${ accent }66` } } aria-hidden="true">
														{ renderIcon( step.icon ) }
													</span>
												) }
											</div>
										) }
									</div>
								</div>
							);
						} ) }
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

export default Style2;
