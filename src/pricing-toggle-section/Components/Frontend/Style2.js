// Style 2 — Dark Glassmorphism (self-contained dark navy preset)
// Dark navy (#0f172a), frosted-glass plan cards with backdrop-filter: blur,
// neon indigo/violet toggle pill, gradient "Most Popular" badge text,
// neon-glow CTA button on highlighted plan.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { checkIcon, crossIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		defaultBilling,
		toggleLabelMonthly,
		toggleLabelAnnual,
		annualSavingsBadge,
		showSavingsBadge,
		plans = [],
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isToggle, isSavingsBadge } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	const [ billing, setBilling ] = useState( defaultBilling || 'annual' );
	const isAnnual = billing === 'annual';

	return (
		<section className="bpsc-pts-section bpsc-pts-style-2">
			<div className="bpsc-pts-container">

				{ /* Radial glow */ }
				<div className="bpsc-pts-s2-glow" aria-hidden="true" />

				<div className="bpsc-pts-s2-content">
					<header className="bpsc-pts-header bpsc-pts-s2-header">
						{ isBadge && badgeText && (
							<div className="bpsc-pts-badge-wrap">
								<span className="bpsc-pts-s2-badge">{ badgeText }</span>
							</div>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-pts-title bpsc-pts-s2-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-pts-subtitle bpsc-pts-s2-subtitle">{ subtitle }</p>
						) }
					</header>

					{ isToggle && (
						<div className="bpsc-pts-toggle-wrap bpsc-pts-s2-toggle-wrap">
							<span
								className={ `bpsc-pts-toggle-label ${ ! isAnnual ? 'is-active' : '' }` }
								onClick={ () => setBilling( 'monthly' ) }
								role="button"
								tabIndex="0"
								onKeyDown={ ( e ) => { if ( e.key === 'Enter' || e.key === ' ' ) setBilling( 'monthly' ); } }
							>
								{ toggleLabelMonthly || __( 'Monthly', 'section-collection' ) }
							</span>

							<label className="bpsc-pts-toggle" aria-label={ toggleLabelAnnual }>
								<input
									type="checkbox"
									className="bpsc-pts-toggle-input"
									checked={ isAnnual }
									onChange={ () => setBilling( isAnnual ? 'monthly' : 'annual' ) }
								/>
								<span className="bpsc-pts-toggle-track" aria-hidden="true">
									<span className="bpsc-pts-toggle-thumb" />
								</span>
							</label>

							<span
								className={ `bpsc-pts-toggle-label ${ isAnnual ? 'is-active' : '' }` }
								onClick={ () => setBilling( 'annual' ) }
								role="button"
								tabIndex="0"
								onKeyDown={ ( e ) => { if ( e.key === 'Enter' || e.key === ' ' ) setBilling( 'annual' ); } }
							>
								{ toggleLabelAnnual || __( 'Annual', 'section-collection' ) }
							</span>

							{ isSavingsBadge && showSavingsBadge && annualSavingsBadge && isAnnual && (
								<span className="bpsc-pts-savings-badge bpsc-pts-s2-savings">
									{ annualSavingsBadge }
								</span>
							) }
						</div>
					) }

					{ plans.length > 0 && (
						<div className="bpsc-pts-plan-grid bpsc-pts-s2-grid">
							{ plans.map( ( plan ) => {
								const price  = isAnnual ? plan.priceAnnual : plan.priceMonthly;
								const period = isAnnual ? plan.periodAnnual : plan.periodMonthly;
								return (
									<article
										key={ plan.id || plan.name }
										className={ `bpsc-pts-s2-card ${ plan.highlighted ? 'bpsc-pts-s2-card--hl' : '' }` }
									>
										{ plan.highlighted && plan.highlightLabel && (
											<div className="bpsc-pts-s2-hl-badge">
												{ plan.highlightLabel }
											</div>
										) }

										<header className="bpsc-pts-card-header">
											<h3 className="bpsc-pts-plan-name bpsc-pts-s2-plan-name">
												{ plan.name }
											</h3>
											{ plan.description && (
												<p className="bpsc-pts-plan-desc bpsc-pts-s2-plan-desc">
													{ plan.description }
												</p>
											) }
										</header>

										<div className="bpsc-pts-price-block">
											<div className="bpsc-pts-price-row">
												{ plan.currency && (
													<span className="bpsc-pts-currency bpsc-pts-s2-currency">
														{ plan.currency }
													</span>
												) }
												<span className="bpsc-pts-price-amount bpsc-pts-s2-price">
													{ price }
												</span>
											</div>
											{ period && (
												<span className="bpsc-pts-price-period bpsc-pts-s2-period">
													{ period }
												</span>
											) }
										</div>

										{ plan.features?.length > 0 && (
											<ul className="bpsc-pts-feature-list">
												{ plan.features.map( ( feat, i ) => (
													<li key={ i } className="bpsc-pts-feature-item">
														<span
															className={ `bpsc-pts-feature-icon ${ feat.included ? 'is-included' : 'is-excluded' }` }
															aria-hidden="true"
														>
															{ feat.included ? checkIcon : crossIcon }
														</span>
														<span className="bpsc-pts-feature-text bpsc-pts-s2-feat-text">
															{ feat.text }
														</span>
													</li>
												) ) }
											</ul>
										) }

										{ plan.ctaLabel && (
											<a
												href={ safeHref( plan.ctaUrl || '#' ) }
												target={ plan.ctaNewTab ? '_blank' : '_self' }
												rel={ plan.ctaNewTab ? 'noopener noreferrer' : undefined }
												className={ `bpsc-pts-cta-btn bpsc-pts-s2-cta ${ plan.highlighted ? 'bpsc-pts-s2-cta--hl' : '' }` }
												style={ plan.highlighted ? {
													background: `linear-gradient(135deg, ${ accent }, color-mix(in srgb, ${ accent } 70%, #8b5cf6 30%))`,
												} : {} }
											>
												{ plan.ctaLabel }
												<span className="bpsc-pts-btn-icon" aria-hidden="true">
													{ arrowRightIcon }
												</span>
											</a>
										) }
									</article>
								);
							} ) }
						</div>
					) }
				</div>
			</div>
		</section>
	);
};

export default Style2;
