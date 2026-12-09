import { __ } from '@wordpress/i18n';
import { checkIcon, crossIcon, arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';

/**
 * PlanCard — renders one pricing tier.
 *
 * Props:
 *  plan        — single plan object
 *  billing     — 'monthly' | 'annual'
 *  extraClass  — optional class string appended to root element
 *  cardInner   — optional extra JSX content (e.g. style-specific wrappers)
 */
const PlanCard = ( { plan, billing, extraClass = '' } ) => {
	const isAnnual = billing === 'annual';
	const price    = isAnnual ? plan.priceAnnual : plan.priceMonthly;
	const period   = isAnnual ? plan.periodAnnual : plan.periodMonthly;
	const features = plan.features || [];

	return (
		<article
			className={ `bpsc-pts-card ${ plan.highlighted ? 'is-highlighted' : '' } ${ extraClass }` }
			aria-label={ plan.name }
		>
			{ plan.highlighted && plan.highlightLabel && (
				<div className="bpsc-pts-highlight-badge">
					{ plan.highlightLabel }
				</div>
			) }

			<header className="bpsc-pts-card-header">
				<h3 className="bpsc-pts-plan-name">{ plan.name }</h3>
				{ plan.description && (
					<p className="bpsc-pts-plan-desc">{ plan.description }</p>
				) }
			</header>

			<div className="bpsc-pts-price-block">
				<div className="bpsc-pts-price-row">
					{ plan.currency && (
						<span className="bpsc-pts-currency">{ plan.currency }</span>
					) }
					<span className="bpsc-pts-price-amount">{ price }</span>
				</div>
				{ period && (
					<span className="bpsc-pts-price-period">{ period }</span>
				) }
			</div>

			{ features.length > 0 && (
				<ul className="bpsc-pts-feature-list" aria-label={ __( 'Plan features', 'section-collection' ) }>
					{ features.map( ( feat, idx ) => (
						<li key={ idx } className="bpsc-pts-feature-item">
							<span
								className={ `bpsc-pts-feature-icon ${ feat.included ? 'is-included' : 'is-excluded' }` }
								aria-hidden="true"
							>
								{ feat.included ? checkIcon : crossIcon }
							</span>
							<span className="bpsc-pts-feature-text">{ feat.text }</span>
						</li>
					) ) }
				</ul>
			) }

			{ plan.ctaLabel && (
				<a
					href={ safeHref( plan.ctaUrl || '#' ) }
					target={ plan.ctaNewTab ? '_blank' : '_self' }
					rel={ plan.ctaNewTab ? 'noopener noreferrer' : undefined }
					className="bpsc-pts-cta-btn"
				>
					{ plan.ctaLabel }
					<span className="bpsc-pts-btn-icon" aria-hidden="true">
						{ arrowRightIcon }
					</span>
				</a>
			) }
		</article>
	);
};

export default PlanCard;
