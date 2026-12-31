// Style 2 — Two-Column Department Groups
// Roles grouped by department heading on the left column, cards indented right.
// No filter pills — grouping is visual.
// Benefits replaced by a 2-column culture highlight layout.
import { __ } from '@wordpress/i18n';
import { renderIcon, arrowRightIcon, locationIcon, briefcaseIcon } from '../../utils/icons';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		showBenefits,
		benefits = [],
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
	const { isBadge, isTitle, isSubtitle, isBenefits, isApplyButton, isSecondaryBtn } = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	// Group positions by department.
	const grouped = {};
	positions.forEach( ( pos ) => {
		const dept = pos.department || __( 'Other', 'section-collection' );
		if ( ! grouped[ dept ] ) {
			grouped[ dept ] = [];
		}
		grouped[ dept ].push( pos );
	} );
	const deptKeys = Object.keys( grouped );

	return (
		<section className="bpsc-ops-section bpsc-ops-style-2">
			<div className="bpsc-ops-container">

				{ /* Section header */ }
				<header className="bpsc-ops-header">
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

				{ /* Culture 2-col strip (benefits) */ }
				{ isBenefits && showBenefits && benefits.length > 0 && (
					<div className="bpsc-ops-s2-culture-strip">
						{ benefits.map( ( benefit, idx ) => (
							<div key={ benefit.id || idx } className="bpsc-ops-s2-culture-item">
								{ benefit.icon && (
									<div
										className="bpsc-ops-benefit-icon-wrap"
										style={ { backgroundColor: `${ accent }1a` } }
									>
										<span className="bpsc-ops-benefit-icon" style={ { color: accent } } aria-hidden="true">
											{ renderIcon( benefit.icon ) }
										</span>
									</div>
								) }
								<div className="bpsc-ops-benefit-text">
									{ benefit.label && (
										<strong className="bpsc-ops-benefit-label">{ benefit.label }</strong>
									) }
									{ benefit.description && (
										<p className="bpsc-ops-benefit-desc">{ benefit.description }</p>
									) }
								</div>
							</div>
						) ) }
					</div>
				) }

				{ /* Department-grouped job list */ }
				{ positions.length > 0 ? (
					<div className="bpsc-ops-s2-groups">
						{ deptKeys.map( ( dept ) => (
							<div key={ dept } className="bpsc-ops-s2-group">
								<div className="bpsc-ops-s2-group-header">
									<h3
										className="bpsc-ops-s2-dept-label"
										style={ { color: accent } }
									>
										{ dept }
									</h3>
									<span className="bpsc-ops-s2-dept-count">
										{ grouped[ dept ].length }{ ' ' }
										{ grouped[ dept ].length === 1
											? __( 'opening', 'section-collection' )
											: __( 'openings', 'section-collection' )
										}
									</span>
								</div>

								<div className="bpsc-ops-s2-group-cards">
									{ grouped[ dept ].map( ( pos, idx ) => (
										<div
											key={ pos.id || idx }
											className={ `bpsc-ops-card bpsc-ops-s2-card${ pos.isHighlighted ? ' is-highlighted' : '' }` }
										>
											<div className="bpsc-ops-s2-card-row">
												<div className="bpsc-ops-s2-card-info">
													<h4 className="bpsc-ops-job-title">{ pos.title }</h4>
													{ pos.description && (
														<p className="bpsc-ops-job-desc">{ pos.description }</p>
													) }
													<div className="bpsc-ops-chips">
														{ pos.location && (
															<span className="bpsc-ops-chip bpsc-ops-chip-location">
																<span className="bpsc-ops-chip-icon" aria-hidden="true">
																	{ locationIcon }
																</span>
																{ pos.location }
															</span>
														) }
														{ pos.type && (
															<span className="bpsc-ops-chip bpsc-ops-chip-type">
																<span className="bpsc-ops-chip-icon" aria-hidden="true">
																	{ briefcaseIcon }
																</span>
																{ pos.type }
															</span>
														) }
													</div>
												</div>
												{ isApplyButton && pos.applyUrl && (
													<a
														href={ safeHref( pos.applyUrl ) }
														target={ pos.applyNewTab ? '_blank' : '_self' }
														rel={ pos.applyNewTab ? 'noopener noreferrer' : undefined }
														className="bpsc-ops-apply-btn"
													>
														{ applyButtonLabel || __( 'Apply', 'section-collection' ) }
														<span className="bpsc-ops-btn-icon" aria-hidden="true">
															{ arrowRightIcon }
														</span>
													</a>
												) }
											</div>
										</div>
									) ) }
								</div>
							</div>
						) ) }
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

export default Style2;
