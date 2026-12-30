// Style 4 — Compact Table / Editorial List
// Roles rendered as a semantic <table>: columns for Role, Department, Location, Type, Apply.
// Alternating row shading. Minimal, startup no-frills job board embed feel.
// Benefits section toggled off by default in this style.
import { __ } from '@wordpress/i18n';
import { arrowRightIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		positions = [],
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
		noPositionsText,
		applyButtonLabel,
	} = content || {};
	const { isBadge, isTitle, isSubtitle, isApplyButton, isSecondaryBtn } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	return (
		<section className="bpsc-ops-section bpsc-ops-style-4">
			<div className="bpsc-ops-container bpsc-ops-s4-container">

				{ /* Section header */ }
				<header className="bpsc-ops-header bpsc-ops-s4-header">
					{ isBadge && badgeText && (
						<div className="bpsc-ops-badge-wrap">
							<span className="bpsc-ops-badge">{ badgeText }</span>
						</div>
					) }
					{ isTitle && title && (
						<h2 className="bpsc-ops-title">{ title }</h2>
					) }
					{ isSubtitle && subtitle && (
						<p className="bpsc-ops-subtitle">{ subtitle }</p>
					) }
				</header>

				{ /* Positions table */ }
				{ positions.length > 0 ? (
					<div className="bpsc-ops-s4-table-wrap">
						<table className="bpsc-ops-s4-table">
							<thead>
								<tr className="bpsc-ops-s4-thead-row">
									<th className="bpsc-ops-s4-th" scope="col">{ __( 'ROLE', 'section-collection' ) }</th>
									<th className="bpsc-ops-s4-th" scope="col">{ __( 'DEPARTMENT', 'section-collection' ) }</th>
									<th className="bpsc-ops-s4-th" scope="col">{ __( 'LOCATION', 'section-collection' ) }</th>
									<th className="bpsc-ops-s4-th" scope="col">{ __( 'TYPE', 'section-collection' ) }</th>
									{ isApplyButton && (
										<th className="bpsc-ops-s4-th bpsc-ops-s4-th-apply" scope="col">
											{ __( 'APPLY', 'section-collection' ) }
										</th>
									) }
								</tr>
							</thead>
							<tbody>
								{ positions.map( ( pos, idx ) => (
									<tr
										key={ pos.id || idx }
										className={ `bpsc-ops-s4-row${ idx % 2 === 0 ? ' bpsc-ops-s4-row-even' : ' bpsc-ops-s4-row-odd' }${ pos.isHighlighted ? ' bpsc-ops-s4-row-highlighted' : '' }` }
									>
										<td className="bpsc-ops-s4-td bpsc-ops-s4-td-role">
											<span className="bpsc-ops-job-title bpsc-ops-s4-job-title">
												{ pos.title }
											</span>
											{ pos.isHighlighted && (
												<span
													className="bpsc-ops-s4-featured-tag"
													style={ { backgroundColor: accent, color: '#ffffff' } }
												>
													{ __( 'FEATURED', 'section-collection' ) }
												</span>
											) }
											{ pos.description && (
												<p className="bpsc-ops-job-desc bpsc-ops-s4-job-desc">{ pos.description }</p>
											) }
										</td>
										<td className="bpsc-ops-s4-td">
											{ pos.department && (
												<span
													className="bpsc-ops-chip bpsc-ops-chip-dept"
												>
													{ pos.department }
												</span>
											) }
										</td>
										<td className="bpsc-ops-s4-td">
											{ pos.location || '—' }
										</td>
										<td className="bpsc-ops-s4-td">
											{ pos.type && (
												<span className="bpsc-ops-chip bpsc-ops-chip-type">
													{ pos.type }
												</span>
											) }
										</td>
										{ isApplyButton && (
											<td className="bpsc-ops-s4-td bpsc-ops-s4-td-apply">
												{ pos.applyUrl && (
													<a
														href={ safeHref( pos.applyUrl ) }
														target={ pos.applyNewTab ? '_blank' : '_self' }
														rel={ pos.applyNewTab ? 'noopener noreferrer' : undefined }
														className="bpsc-ops-apply-btn bpsc-ops-s4-apply-btn"
													>
														{ applyButtonLabel || __( 'Apply', 'section-collection' ) }
														<span className="bpsc-ops-btn-icon" aria-hidden="true">
															{ arrowRightIcon }
														</span>
													</a>
												) }
											</td>
										) }
									</tr>
								) ) }
							</tbody>
						</table>
					</div>
				) : (
					<p className="bpsc-ops-no-positions">
						{ noPositionsText || __( 'No open positions right now — check back soon.', 'section-collection' ) }
					</p>
				) }

				{ /* CTA area */ }
				{ showCta && ( ctaLabel || ( isSecondaryBtn && ctaSecondaryLabel ) ) && (
					<div className="bpsc-ops-cta-wrap">
						{ ctaLabel && (
							<a
								href={ safeHref( ctaUrl || '#' ) }
								target={ ctaNewTab ? '_blank' : '_self' }
								rel={ ctaNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-cta-primary"
							>
								{ ctaLabel }
							</a>
						) }
						{ isSecondaryBtn && ctaSecondaryLabel && (
							<a
								href={ safeHref( ctaSecondaryUrl || '#' ) }
								target={ ctaSecondaryNewTab ? '_blank' : '_self' }
								rel={ ctaSecondaryNewTab ? 'noopener noreferrer' : undefined }
								className="bpsc-ops-cta-btn bpsc-ops-cta-secondary"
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

export default Style4;
