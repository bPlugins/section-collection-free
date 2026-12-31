// Style 4 — Minimal Lines (editorial / agency feel)
// Borderless layout, plans separated by 1px vertical divider lines.
// Prices in large 64px weight-800 numerals.
// Features as plain bulleted lines (no icon chips).
// Toggle is an underline-style tab switcher (not a pill).
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import { arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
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
		<section className="bpsc-pts-section bpsc-pts-style-4">
			<div className="bpsc-pts-container bpsc-pts-s4-container">

				<header className="bpsc-pts-header bpsc-pts-s4-header">
					{ isBadge && badgeText && (
						<div className="bpsc-pts-badge-wrap">
							<span className="bpsc-pts-badge bpsc-pts-s4-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-pts-title bpsc-pts-s4-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-pts-subtitle bpsc-pts-s4-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Underline-style tab switcher */ }
				{ isToggle && (
					<div
						className="bpsc-pts-s4-tabs"
						role="tablist"
						aria-label={ __( 'Billing period', 'section-collection' ) }
					>
						<button
							type="button"
							role="tab"
							aria-selected={ ! isAnnual }
							className={ `bpsc-pts-s4-tab ${ ! isAnnual ? 'is-active' : '' }` }
							onClick={ () => setBilling( 'monthly' ) }
							style={ ! isAnnual ? { borderBottomColor: accent, color: accent } : {} }
						>
							{ toggleLabelMonthly || __( 'Monthly', 'section-collection' ) }
						</button>
						<button
							type="button"
							role="tab"
							aria-selected={ isAnnual }
							className={ `bpsc-pts-s4-tab ${ isAnnual ? 'is-active' : '' }` }
							onClick={ () => setBilling( 'annual' ) }
							style={ isAnnual ? { borderBottomColor: accent, color: accent } : {} }
						>
							{ toggleLabelAnnual || __( 'Annual', 'section-collection' ) }
							{ isSavingsBadge && showSavingsBadge && annualSavingsBadge && (
								<span className="bpsc-pts-s4-tab-badge">
									{ annualSavingsBadge }
								</span>
							) }
						</button>
					</div>
				) }

				{ plans.length > 0 && (
					<div className="bpsc-pts-s4-plans">
						{ plans.map( ( plan, idx ) => {
							const price  = isAnnual ? plan.priceAnnual : plan.priceMonthly;
							const period = isAnnual ? plan.periodAnnual : plan.periodMonthly;
							return (
								<div
									key={ plan.id || plan.name }
									className={ `bpsc-pts-s4-plan ${ plan.highlighted ? 'bpsc-pts-s4-plan--hl' : '' } ${ idx < plans.length - 1 ? 'has-divider' : '' }` }
								>
									{ plan.highlighted && plan.highlightLabel && (
										<span className="bpsc-pts-s4-hl-label" style={ { color: accent } }>
											{ plan.highlightLabel }
										</span>
									) }

									<h3 className="bpsc-pts-plan-name bpsc-pts-s4-plan-name">
										{ plan.name }
									</h3>

									{ plan.description && (
										<p className="bpsc-pts-plan-desc bpsc-pts-s4-plan-desc">
											{ plan.description }
										</p>
									) }

									<div className="bpsc-pts-s4-price-block">
										<span className="bpsc-pts-s4-currency">{ plan.currency }</span>
										<span className="bpsc-pts-price-amount bpsc-pts-s4-price">
											{ price }
										</span>
									</div>
									{ period && (
										<span className="bpsc-pts-price-period bpsc-pts-s4-period">
											{ period }
										</span>
									) }

									{ plan.features?.length > 0 && (
										<ul className="bpsc-pts-s4-feature-list">
											{ plan.features.map( ( feat, fi ) => (
												feat.included && (
													<li key={ fi } className="bpsc-pts-s4-feature-item">
														<span className="bpsc-pts-s4-bullet" aria-hidden="true">
															&mdash;
														</span>
														<span className="bpsc-pts-feature-text">{ feat.text }</span>
													</li>
												)
											) ) }
										</ul>
									) }

									{ plan.ctaLabel && (
										<a
											href={ safeHref( plan.ctaUrl || '#' ) }
											target={ plan.ctaNewTab ? '_blank' : '_self' }
											rel={ plan.ctaNewTab ? 'noopener noreferrer' : undefined }
											className={ `bpsc-pts-cta-btn bpsc-pts-s4-cta ${ plan.highlighted ? 'bpsc-pts-s4-cta--hl' : '' }` }
										>
											{ plan.ctaLabel }
											<span className="bpsc-pts-btn-icon" aria-hidden="true">
												{ arrowRightIcon }
											</span>
										</a>
									) }
								</div>
							);
						} ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style4;
