// Style 4 — Dark Mode Glow Card
// Deep navy/near-black background with indigo accent.
// Glow shadow on the quiz card.
// Ideal for tech/SaaS dark landing pages.
import { __ } from '@wordpress/i18n';
import { arrowRightIcon, arrowLeftIcon, refreshIcon, renderResultIcon } from '../../utils/icons';
import { useQuizState } from '../Common/QuizEngine';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
	const { content, elements, accentColor } = attributes;
	const {
		badgeText,
		title,
		subtitle,
		startButtonLabel,
		questions = [],
		retakeLabel,
		emailCapturePlaceholder,
		emailCaptureButtonLabel,
	} = content || {};
	const {
		isBadge, isTitle, isSubtitle, isProgressBar,
		isRetakeButton, isEmailCapture, isResultIcon,
	} = elements || {};
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	const {
		stage, currentStep, answers, matchedResult,
		email, setEmail, totalSteps, progress,
		startQuiz, selectAnswer, goNext, goBack, submitEmail, retake,
	} = useQuizState( questions, content?.results || [], isEmailCapture );

	const currentQuestion = questions[ currentStep ] || null;
	const currentAnswer   = currentQuestion ? answers[ currentQuestion.id ] : null;

	return (
		<section className="bpsc-lqs-section bpsc-lqs-style-4">
			<div className="bpsc-lqs-container bpsc-lqs-s4-container">

				{ /* Glow orb */ }
				<div className="bpsc-lqs-s4-glow" style={ { background: `radial-gradient(ellipse at center, ${ accent }33 0%, transparent 70%)` } } aria-hidden="true" />

				{ /* Header */ }
				{ stage === 'intro' && (
					<header className="bpsc-lqs-header bpsc-lqs-s4-header">
						{ isBadge && badgeText && (
							<div className="bpsc-lqs-badge-wrap">
								<span className="bpsc-lqs-badge bpsc-lqs-s4-badge">{ badgeText }</span>
							</div>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-lqs-title bpsc-lqs-s4-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-lqs-subtitle bpsc-lqs-s4-subtitle">{ subtitle }</p>
						) }
					</header>
				) }

				<div className="bpsc-lqs-panel-wrap">
					<div
						className="bpsc-lqs-panel bpsc-lqs-s4-panel"
						style={ { boxShadow: `0 0 60px ${ accent }40` } }
					>

						{ /* INTRO */ }
						{ stage === 'intro' && (
							<div className="bpsc-lqs-intro bpsc-lqs-s4-intro">
								{ questions.length > 0 && (
									<p className="bpsc-lqs-s4-intro-count">
										{ questions.length } { __( 'questions', 'section-collection' ) }
									</p>
								) }
								<button
									type="button"
									className="bpsc-lqs-start-btn bpsc-lqs-s4-start-btn"
									style={ { background: `linear-gradient(135deg, ${ accent }, ${ accent }cc)`, boxShadow: `0 8px 24px ${ accent }55` } }
									onClick={ startQuiz }
								>
									{ startButtonLabel || __( 'Take the Quiz', 'section-collection' ) }
									<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
								</button>
							</div>
						) }

						{ /* QUESTION */ }
						{ stage === 'question' && currentQuestion && (
							<div className="bpsc-lqs-step bpsc-lqs-s4-step">
								{ isProgressBar && (
									<div className="bpsc-lqs-progress-wrap bpsc-lqs-s4-progress">
										<div className="bpsc-lqs-progress-track bpsc-lqs-s4-track">
											<div
												className="bpsc-lqs-progress-fill bpsc-lqs-s4-fill"
												style={ {
													width: `${ progress }%`,
													background: `linear-gradient(90deg, ${ accent }, ${ accent }cc)`,
													transition: 'width 0.3s ease',
													boxShadow: `0 0 8px ${ accent }88`,
												} }
											/>
										</div>
										<span className="bpsc-lqs-progress-label bpsc-lqs-s4-progress-label">
											{ currentStep + 1 } / { totalSteps }
										</span>
									</div>
								) }

								<p className="bpsc-lqs-question-text bpsc-lqs-s4-question-text">
									{ currentQuestion.question }
								</p>

								<div className="bpsc-lqs-choices bpsc-lqs-s4-choices">
									{ ( currentQuestion.choices || [] ).map( ( choice ) => (
										<button
											key={ choice.id }
											type="button"
											className={ `bpsc-lqs-choice bpsc-lqs-s4-choice${ currentAnswer === choice.value ? ' is-selected' : '' }` }
											onClick={ () => selectAnswer( currentQuestion.id, choice.value ) }
											aria-pressed={ currentAnswer === choice.value }
											style={ currentAnswer === choice.value
												? { borderColor: accent, backgroundColor: `${ accent }22`, color: '#e0e7ff' }
												: {}
											}
										>
											{ choice.label }
										</button>
									) ) }
								</div>

								<div className="bpsc-lqs-nav bpsc-lqs-s4-nav">
									<button type="button" className="bpsc-lqs-back-btn bpsc-lqs-s4-back-btn" onClick={ goBack }>
										<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowLeftIcon }</span>
										{ __( 'Back', 'section-collection' ) }
									</button>
									<button
										type="button"
										className="bpsc-lqs-next-btn bpsc-lqs-s4-next-btn"
										style={ currentAnswer
											? { background: `linear-gradient(135deg, ${ accent }, ${ accent }cc)`, boxShadow: `0 4px 16px ${ accent }55` }
											: {}
										}
										disabled={ ! currentAnswer }
										onClick={ () => goNext( answers ) }
									>
										{ currentStep + 1 < totalSteps
											? __( 'Next', 'section-collection' )
											: __( 'See My Result', 'section-collection' )
										}
										<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
									</button>
								</div>
							</div>
						) }

						{ /* EMAIL */ }
						{ stage === 'email' && (
							<div className="bpsc-lqs-email-gate bpsc-lqs-s4-email-gate">
								<p className="bpsc-lqs-email-label bpsc-lqs-s4-email-label">
									{ __( 'Enter your email to reveal your personalised result.', 'section-collection' ) }
								</p>
								<div className="bpsc-lqs-email-row">
									<input
										type="email"
										className="bpsc-lqs-email-input bpsc-lqs-s4-email-input"
										placeholder={ emailCapturePlaceholder || __( 'Enter your email to see results', 'section-collection' ) }
										value={ email }
										onChange={ ( e ) => setEmail( e.target.value ) }
									/>
									<button
										type="button"
										className="bpsc-lqs-email-submit bpsc-lqs-s4-email-submit"
										style={ { background: `linear-gradient(135deg, ${ accent }, ${ accent }cc)` } }
										onClick={ submitEmail }
									>
										{ emailCaptureButtonLabel || __( 'Show My Results', 'section-collection' ) }
									</button>
								</div>
							</div>
						) }

						{ /* RESULT */ }
						{ stage === 'result' && matchedResult && (
							<div className="bpsc-lqs-result bpsc-lqs-s4-result">
								{ isResultIcon && matchedResult.icon && (
									<div className="bpsc-lqs-result-icon-wrap bpsc-lqs-s4-icon-wrap" style={ { backgroundColor: `${ accent }22`, boxShadow: `0 0 24px ${ accent }44` } }>
										<span className="bpsc-lqs-result-icon" style={ { color: accent } } aria-hidden="true">
											{ renderResultIcon( matchedResult.icon ) }
										</span>
									</div>
								) }
								<div className="bpsc-lqs-result-card bpsc-lqs-s4-result-card">
									<h3 className="bpsc-lqs-result-heading bpsc-lqs-s4-result-heading">{ matchedResult.heading }</h3>
									{ matchedResult.description && (
										<p className="bpsc-lqs-result-desc bpsc-lqs-s4-result-desc">{ matchedResult.description }</p>
									) }
									{ matchedResult.ctaLabel && (
										<a
											href={ safeHref( matchedResult.ctaUrl || '#' ) }
											target={ matchedResult.ctaNewTab ? '_blank' : '_self' }
											rel={ matchedResult.ctaNewTab ? 'noopener noreferrer' : undefined }
											className="bpsc-lqs-cta-btn bpsc-lqs-s4-cta-btn"
											style={ { background: `linear-gradient(135deg, ${ accent }, ${ accent }cc)`, boxShadow: `0 8px 24px ${ accent }55` } }
										>
											{ matchedResult.ctaLabel }
											<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
										</a>
									) }
								</div>
								{ isRetakeButton && (
									<button type="button" className="bpsc-lqs-retake-btn bpsc-lqs-s4-retake-btn" onClick={ retake }>
										<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ refreshIcon }</span>
										{ retakeLabel || __( 'Retake Quiz', 'section-collection' ) }
									</button>
								) }
							</div>
						) }

					</div>
				</div>

			</div>
		</section>
	);
};

export default Style4;
