// Style 2 — Split Panel with Illustration
// Left column: sticky context panel with title, subtitle, and a step-aware icon/illustration.
// Right column: the active quiz step.
// Good for product-recommendation quiz use cases.
import { __ } from '@wordpress/i18n';
import { arrowRightIcon, arrowLeftIcon, refreshIcon, renderResultIcon, checkCircleIcon } from '../../utils/icons';
import { useQuizState } from '../Common/QuizEngine';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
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
		<section className="bpsc-lqs-section bpsc-lqs-style-2">
			<div className="bpsc-lqs-container bpsc-lqs-s2-container">
				<div className="bpsc-lqs-s2-split">

					{ /* Left panel */ }
					<aside className="bpsc-lqs-s2-left">
						{ isBadge && badgeText && (
							<span className="bpsc-lqs-badge bpsc-lqs-s2-badge">{ badgeText }</span>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-lqs-title bpsc-lqs-s2-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-lqs-subtitle bpsc-lqs-s2-subtitle">{ subtitle }</p>
						) }

						{ /* Step indicator dots */ }
						{ stage === 'question' && totalSteps > 0 && (
							<div className="bpsc-lqs-s2-step-dots" aria-hidden="true">
								{ questions.map( ( _, idx ) => (
									<span
										key={ idx }
										className={ `bpsc-lqs-s2-dot${ idx === currentStep ? ' is-active' : '' }${ idx < currentStep ? ' is-done' : '' }` }
										style={ idx === currentStep || idx < currentStep ? { backgroundColor: accent } : {} }
									/>
								) ) }
							</div>
						) }

						{ /* Big step icon */ }
						{ stage === 'question' && currentQuestion && (
							<div
								className="bpsc-lqs-s2-step-icon"
								style={ { color: accent, borderColor: accent } }
								aria-hidden="true"
							>
								<span className="bpsc-lqs-s2-step-number" style={ { color: accent } }>
									{ currentStep + 1 }
								</span>
							</div>
						) }

						{ stage === 'result' && (
							<div
								className="bpsc-lqs-s2-result-icon-panel"
								style={ { color: accent } }
								aria-hidden="true"
							>
								{ checkCircleIcon }
							</div>
						) }
					</aside>

					{ /* Right panel (quiz steps) */ }
					<div className="bpsc-lqs-s2-right">
						<div className="bpsc-lqs-panel bpsc-lqs-s2-panel">

							{ /* INTRO */ }
							{ stage === 'intro' && (
								<div className="bpsc-lqs-intro bpsc-lqs-s2-intro">
									<p className="bpsc-lqs-s2-intro-hint">
										{ questions.length > 0 && `${ questions.length } ${ __( 'questions', 'section-collection' ) }` }
									</p>
									<button
										type="button"
										className="bpsc-lqs-start-btn"
										style={ { backgroundColor: accent } }
										onClick={ startQuiz }
									>
										{ startButtonLabel || __( 'Take the Quiz', 'section-collection' ) }
										<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
									</button>
								</div>
							) }

							{ /* QUESTION */ }
							{ stage === 'question' && currentQuestion && (
								<div className="bpsc-lqs-step bpsc-lqs-s2-step">
									{ isProgressBar && (
										<div className="bpsc-lqs-progress-wrap">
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

									<p className="bpsc-lqs-question-text">{ currentQuestion.question }</p>

									<div className="bpsc-lqs-choices bpsc-lqs-s2-choices">
										{ ( currentQuestion.choices || [] ).map( ( choice ) => (
											<button
												key={ choice.id }
												type="button"
												className={ `bpsc-lqs-choice bpsc-lqs-s2-choice${ currentAnswer === choice.value ? ' is-selected' : '' }` }
												onClick={ () => selectAnswer( currentQuestion.id, choice.value ) }
												aria-pressed={ currentAnswer === choice.value }
											>
												{ choice.label }
											</button>
										) ) }
									</div>

									<div className="bpsc-lqs-nav bpsc-lqs-s2-nav">
										<button type="button" className="bpsc-lqs-back-btn" onClick={ goBack }>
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

							{ /* EMAIL */ }
							{ stage === 'email' && (
								<div className="bpsc-lqs-email-gate bpsc-lqs-s2-email-gate">
									<p className="bpsc-lqs-email-label">
										{ __( 'Enter your email to reveal your personalised result.', 'section-collection' ) }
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

							{ /* RESULT */ }
							{ stage === 'result' && matchedResult && (
								<div className="bpsc-lqs-result bpsc-lqs-s2-result">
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
										<button type="button" className="bpsc-lqs-retake-btn" onClick={ retake }>
											<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ refreshIcon }</span>
											{ retakeLabel || __( 'Retake Quiz', 'section-collection' ) }
										</button>
									) }
								</div>
							) }

						</div>
					</div>

				</div>
			</div>
		</section>
	);
};

export default Style2;
