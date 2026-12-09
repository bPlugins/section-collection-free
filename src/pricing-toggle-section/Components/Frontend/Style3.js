// Style 3 — Rounded Card Stack
// Cards with 24px radius + soft drop shadow.
// Highlighted plan is elevated (transform: translateY(-12px)).
// Savings badge is a ribbon in the top-right corner of the highlighted card.
// Toggle uses a pill with animated sliding thumb.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import BillingToggle from '../Common/BillingToggle';
import PlanCard from '../Common/PlanCard';

const Style3 = ( { attributes } ) => {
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
		<section className="bpsc-pts-section bpsc-pts-style-3">
			<div className="bpsc-pts-container">

				<header className="bpsc-pts-header bpsc-pts-s3-header">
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
						extraClass="bpsc-pts-s3-toggle"
					/>
				) }

				{ plans.length > 0 && (
					<div className="bpsc-pts-plan-grid bpsc-pts-s3-grid">
						{ plans.map( ( plan ) => (
							<PlanCard
								key={ plan.id || plan.name }
								plan={ plan }
								billing={ billing }
								extraClass={ plan.highlighted ? 'bpsc-pts-s3-elevated' : '' }
							/>
						) ) }
					</div>
				) }

			</div>
		</section>
	);
};

export default Style3;
