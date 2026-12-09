// Style 5 — Full-Page Pricing Hub
// Toggle + plan cards + feature comparison table + FAQ accordion.
// All three layers share the same billing toggle state.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import BillingToggle from '../Common/BillingToggle';
import PlanCard from '../Common/PlanCard';
import { checkIcon, crossIcon, dashIcon, chevronDownIcon } from '../../utils/icons';

const ComparisonTable = ( { plans, comparisonTable } ) => {
	const rows = comparisonTable?.rows || [];
	if ( ! rows.length ) return null;

	// Interpret a cell value: 'true'/'false' string becomes check/cross icon.
	const renderCell = ( val ) => {
		if ( val === 'true' || val === true ) {
			return <span className="bpsc-pts-cell-check" aria-label={ __( 'Included', 'section-collection' ) }>{ checkIcon }</span>;
		}
		if ( val === 'false' || val === false ) {
			return <span className="bpsc-pts-cell-cross" aria-label={ __( 'Not included', 'section-collection' ) }>{ crossIcon }</span>;
		}
		if ( ! val || val === '-' ) {
			return <span className="bpsc-pts-cell-dash" aria-label={ __( 'Not applicable', 'section-collection' ) }>{ dashIcon }</span>;
		}
		return <span>{ val }</span>;
	};

	return (
		<div className="bpsc-pts-comp-wrap">
			{ comparisonTable.title && (
				<h3 className="bpsc-pts-comp-title">{ comparisonTable.title }</h3>
			) }
			<div className="bpsc-pts-comp-table-scroll">
				<table className="bpsc-pts-comp-table">
					<thead>
						<tr>
							<th className="bpsc-pts-comp-th bpsc-pts-comp-th-feature">
								{ __( 'FEATURE', 'section-collection' ) }
							</th>
							{ plans.map( ( plan ) => (
								<th key={ plan.id || plan.name } className="bpsc-pts-comp-th">
									{ plan.name }
								</th>
							) ) }
						</tr>
					</thead>
					<tbody>
						{ rows.map( ( row, idx ) => (
							<tr key={ row.id || idx }>
								<td className="bpsc-pts-comp-td bpsc-pts-comp-feature-label">
									{ row.feature }
								</td>
								{ plans.map( ( plan, pi ) => (
									<td key={ plan.id || pi } className="bpsc-pts-comp-td bpsc-pts-comp-value">
										{ renderCell( row.values?.[ pi ] ) }
									</td>
								) ) }
							</tr>
						) ) }
					</tbody>
				</table>
			</div>
		</div>
	);
};

const FaqAccordion = ( { faqItems, faqTitle } ) => {
	const [ openIdx, setOpenIdx ] = useState( null );

	if ( ! faqItems?.length ) return null;

	return (
		<div className="bpsc-pts-faq-wrap">
			{ faqTitle && (
				<h3 className="bpsc-pts-faq-title">{ faqTitle }</h3>
			) }
			<div className="bpsc-pts-faq-list">
				{ faqItems.map( ( item, idx ) => (
					<div
						key={ item.id || idx }
						className={ `bpsc-pts-faq-item ${ openIdx === idx ? 'is-open' : '' }` }
					>
						<button
							type="button"
							className="bpsc-pts-faq-question"
							aria-expanded={ openIdx === idx }
							onClick={ () => setOpenIdx( openIdx === idx ? null : idx ) }
						>
							<span>{ item.question }</span>
							<span className={ `bpsc-pts-faq-icon ${ openIdx === idx ? 'is-open' : '' }` } aria-hidden="true">
								{ chevronDownIcon }
							</span>
						</button>
						{ openIdx === idx && (
							<div className="bpsc-pts-faq-answer">
								{ item.answer }
							</div>
						) }
					</div>
				) ) }
			</div>
		</div>
	);
};

const Style5 = ( { attributes } ) => {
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
		comparisonTable,
		faqItems = [],
		faqTitle,
	} = content || {};
	const {
		isBadge,
		isTitle,
		isSubtitle,
		isToggle,
		isSavingsBadge,
		isComparisonTable,
		isFaq,
	} = elements || {};

	const [ billing, setBilling ] = useState( defaultBilling || 'annual' );

	return (
		<section className="bpsc-pts-section bpsc-pts-style-5">
			<div className="bpsc-pts-container">

				<header className="bpsc-pts-header bpsc-pts-s5-header">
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
						extraClass="bpsc-pts-s5-toggle"
					/>
				) }

				{ /* Plan cards */ }
				{ plans.length > 0 && (
					<div className="bpsc-pts-plan-grid bpsc-pts-s5-grid">
						{ plans.map( ( plan ) => (
							<PlanCard
								key={ plan.id || plan.name }
								plan={ plan }
								billing={ billing }
							/>
						) ) }
					</div>
				) }

				{ /* Feature comparison table */ }
				{ isComparisonTable && comparisonTable?.show && (
					<ComparisonTable
						plans={ plans }
						comparisonTable={ comparisonTable }
					/>
				) }

				{ /* FAQ accordion */ }
				{ isFaq && faqItems.length > 0 && (
					<FaqAccordion faqItems={ faqItems } faqTitle={ faqTitle } />
				) }

			</div>
		</section>
	);
};

export default Style5;
