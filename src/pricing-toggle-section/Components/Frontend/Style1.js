// Style 1 — Light Clean Cards (canonical SaaS pattern — Stripe / Linear feel)
// White cards on light-grey background, toggle pill above the 3-col grid,
// accent-coloured highlighted plan with white text, feature checklist rows.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import BillingToggle from '../Common/BillingToggle';
import PlanCard from '../Common/PlanCard';

const Style1 = ( { attributes } ) => {
	const { content, elements } = attributes;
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

	const [ billing, setBilling ] = useState( defaultBilling || 'annual' );

	return (
		<section className="bpsc-pts-section bpsc-pts-style-1">
			<div className="bpsc-pts-container">

				<header className="bpsc-pts-header">
					{ isBadge && badgeText && (
						<div className="bpsc-pts-badge-wrap">
							<span className="bpsc-pts-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-pts-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-pts-subtitle">{ subtitle }</p>
					) }
				</header>

				{ isToggle && (
					<BillingToggle
						billing={ billing }
						onToggle={ setBilling }
						labelMonthly={ toggleLabelMonthly || __( 'Monthly', 'section-collection' ) }
						labelAnnual={ toggleLabelAnnual || __( 'Annual', 'section-collection' ) }
						savingsBadge={ annualSavingsBadge }
						showSavingsBadge={ isSavingsBadge && showSavingsBadge }
					/>
				) }

				{ plans.length > 0 && (
					<div className="bpsc-pts-plan-grid">
						{ plans.map( ( plan ) => (
							<PlanCard
								key={ plan.id || plan.name }
								plan={ plan }
								billing={ billing }
							/>
						) ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style1;
