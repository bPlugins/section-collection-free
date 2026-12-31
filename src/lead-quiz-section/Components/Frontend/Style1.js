// Style 1 — Centered Card (SaaS default)
// Centered intro header above a white card panel.
// Button-grid answer choices in a 2-col grid.
// Result card with icon, heading, and CTA.
import { __ } from '@wordpress/i18n';
import { arrowRightIcon, arrowLeftIcon, refreshIcon, renderResultIcon } from '../../utils/icons';
import { useQuizState } from '../Common/QuizEngine';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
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
		<section className="bpsc-lqs-section bpsc-lqs-style-1">
			<div className="bpsc-lqs-container">

				{ /* Section header */ }
				{ stage === 'intro' && (
					<header className="bpsc-lqs-header">
						{ isBadge && badgeText && (
							<div className="bpsc-lqs-badge-wrap">
								<span className="bpsc-lqs-badge">{ badgeText }</span>
							</div>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-lqs-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-lqs-subtitle">{ subtitle }</p>
						) }
					</header>
				) }

				<div className="bpsc-lqs-panel-wrap">
					<div className="bpsc-lqs-panel bpsc-lqs-s1-panel">

						{ /* INTRO stage */ }
						{ stage === 'intro' && (
							<div className="bpsc-lqs-intro bpsc-lqs-s1-intro">
								<button
									type="button"
									className="bpsc-lqs-start-btn"
									style={ { backgroundColor: accent } }
									onClick={ startQuiz }
								>
									{ startButtonLabel || __( 'Take the Quiz', 'section-collection' ) }
									<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
								</button>
								{ questions.length > 0 && (
									<p className="bpsc-lqs-question-count">
										{ questions.length } { __( 'quick questions', 'section-collection' ) }
									</p>
								) }
							</div>
						) }

						{ /* QUESTION stage */ }
						{ stage === 'question' && currentQuestion && (
							<div className="bpsc-lqs-step bpsc-lqs-s1-step">

								{ /* Progress bar */ }
								{ isProgressBar && (
									<div className="bpsc-lqs-progress-wrap" aria-label={ __( 'Quiz progress', 'section-collection' ) }>
										<div className="bpsc-lqs-progress-track">
											<div
												className="bpsc-lqs-progress-fill"
												style={ {
													width: `${ progress }%`,
													backgroundColor: accent,
													transition: 'width 0.3s ease',
												} }
											/>
										</div>
										<span className="bpsc-lqs-progress-label">
											{ currentStep + 1 } / { totalSteps }
										</span>
									</div>
								) }

								<p className="bpsc-lqs-question-text">
									{ currentQuestion.question }
								</p>

								<div className="bpsc-lqs-choices bpsc-lqs-s1-choices">
									{ ( currentQuestion.choices || [] ).map( ( choice ) => (
										<button
											key={ choice.id }
											type="button"
											className={ `bpsc-lqs-choice bpsc-lqs-s1-choice${ currentAnswer === choice.value ? ' is-selected' : '' }` }
											onClick={ () => selectAnswer( currentQuestion.id, choice.value ) }
											aria-pressed={ currentAnswer === choice.value }
										>
											{ choice.label }
										</button>
									) ) }
								</div>

								<div className="bpsc-lqs-nav bpsc-lqs-s1-nav">
									<button
										type="button"
										className="bpsc-lqs-back-btn"
										onClick={ goBack }
									>
										<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowLeftIcon }</span>
										{ __( 'Back', 'section-collection' ) }
									</button>
									<button
										type="button"
										className="bpsc-lqs-next-btn"
										style={ { backgroundColor: accent } }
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

						{ /* EMAIL stage */ }
						{ stage === 'email' && (
							<div className="bpsc-lqs-email-gate bpsc-lqs-s1-email-gate">
								<p className="bpsc-lqs-email-label">
									{ __( 'Almost there! Enter your email to reveal your result.', 'section-collection' ) }
								</p>
								<div className="bpsc-lqs-email-row">
									<input
										type="email"
										className="bpsc-lqs-email-input"
										placeholder={ emailCapturePlaceholder || __( 'Enter your email to see results', 'section-collection' ) }
										value={ email }
										onChange={ ( e ) => setEmail( e.target.value ) }
									/>
									<button
										type="button"
										className="bpsc-lqs-email-submit"
										style={ { backgroundColor: accent } }
										onClick={ submitEmail }
									>
										{ emailCaptureButtonLabel || __( 'Show My Results', 'section-collection' ) }
									</button>
								</div>
							</div>
						) }

						{ /* RESULT stage */ }
						{ stage === 'result' && matchedResult && (
							<div className="bpsc-lqs-result bpsc-lqs-s1-result">
								{ isResultIcon && matchedResult.icon && (
									<div className="bpsc-lqs-result-icon-wrap">
										<span className="bpsc-lqs-result-icon" aria-hidden="true">
											{ renderResultIcon( matchedResult.icon ) }
										</span>
									</div>
								) }
								<div className="bpsc-lqs-result-card">
									<h3 className="bpsc-lqs-result-heading">{ matchedResult.heading }</h3>
									{ matchedResult.description && (
										<p className="bpsc-lqs-result-desc">{ matchedResult.description }</p>
									) }
									{ matchedResult.ctaLabel && (
										<a
											href={ safeHref( matchedResult.ctaUrl || '#' ) }
											target={ matchedResult.ctaNewTab ? '_blank' : '_self' }
											rel={ matchedResult.ctaNewTab ? 'noopener noreferrer' : undefined }
											className="bpsc-lqs-cta-btn"
										>
											{ matchedResult.ctaLabel }
											<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
										</a>
									) }
								</div>
								{ isRetakeButton && (
									<button
										type="button"
										className="bpsc-lqs-retake-btn"
										onClick={ retake }
									>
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

export default Style1;
