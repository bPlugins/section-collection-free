// Style 5 — Inline Conversational Pills
// No "card" box — questions appear inline with a subtle fade context.
// Choices rendered as pill tags in a wrapping flex row.
// Feels like a chat interface; low visual weight.
// Fits inside a page section between other blocks.
import { __ } from '@wordpress/i18n';
import { arrowRightIcon, arrowLeftIcon, refreshIcon, renderResultIcon } from '../../utils/icons';
import { useQuizState } from '../Common/QuizEngine';
import { safeHref } from '../../../utils/security';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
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
		<section className="bpsc-lqs-section bpsc-lqs-style-5">
			<div className="bpsc-lqs-container bpsc-lqs-s5-container">

				{ /* INTRO */ }
				{ stage === 'intro' && (
					<div className="bpsc-lqs-s5-intro-wrap">
						{ isBadge && badgeText && (
							<span className="bpsc-lqs-badge bpsc-lqs-s5-badge">{ badgeText }</span>
						) }
						{ isTitle && title && (
							<h2 className="bpsc-lqs-title bpsc-lqs-s5-title">{ title }</h2>
						) }
						{ isSubtitle && subtitle && (
							<p className="bpsc-lqs-subtitle bpsc-lqs-s5-subtitle">{ subtitle }</p>
						) }
						<button
							type="button"
							className="bpsc-lqs-start-btn bpsc-lqs-s5-start-btn"
							style={ { borderColor: accent } }
							onClick={ startQuiz }
						>
							{ startButtonLabel || __( 'Take the Quiz', 'section-collection' ) }
							<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
						</button>
					</div>
				) }

				{ /* QUESTION */ }
				{ stage === 'question' && currentQuestion && (
					<div className="bpsc-lqs-s5-step-wrap">

						{ isProgressBar && (
							<div className="bpsc-lqs-progress-wrap bpsc-lqs-s5-progress">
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
								<span className="bpsc-lqs-progress-label bpsc-lqs-s5-progress-label" style={ { color: accent } }>
									{ currentStep + 1 } / { totalSteps }
								</span>
							</div>
						) }

						<p className="bpsc-lqs-question-text bpsc-lqs-s5-question-text">
							{ currentQuestion.question }
						</p>

						{ /* Pill-tag choices */ }
						<div className="bpsc-lqs-choices bpsc-lqs-s5-choices">
							{ ( currentQuestion.choices || [] ).map( ( choice ) => (
								<button
									key={ choice.id }
									type="button"
									className={ `bpsc-lqs-choice bpsc-lqs-s5-choice${ currentAnswer === choice.value ? ' is-selected' : '' }` }
									onClick={ () => selectAnswer( currentQuestion.id, choice.value ) }
									aria-pressed={ currentAnswer === choice.value }
									style={ currentAnswer === choice.value
										? { backgroundColor: accent, borderColor: accent, color: '#ffffff' }
										: { borderColor: accent, color: accent }
									}
								>
									{ choice.label }
								</button>
							) ) }
						</div>

						<div className="bpsc-lqs-nav bpsc-lqs-s5-nav">
							<button type="button" className="bpsc-lqs-back-btn bpsc-lqs-s5-back-btn" onClick={ goBack }>
								<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowLeftIcon }</span>
								{ __( 'Back', 'section-collection' ) }
							</button>
							<button
								type="button"
								className="bpsc-lqs-next-btn bpsc-lqs-s5-next-btn"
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
					<div className="bpsc-lqs-s5-email-wrap">
						<p className="bpsc-lqs-email-label bpsc-lqs-s5-email-label">
							{ __( 'Enter your email to get your personalised result.', 'section-collection' ) }
						</p>
						<div className="bpsc-lqs-email-row bpsc-lqs-s5-email-row">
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
					<div className="bpsc-lqs-s5-result-wrap">
						<div className="bpsc-lqs-result bpsc-lqs-s5-result">
							{ isResultIcon && matchedResult.icon && (
								<div className="bpsc-lqs-result-icon-wrap bpsc-lqs-s5-icon-wrap" style={ { color: accent } }>
									<span className="bpsc-lqs-result-icon" aria-hidden="true">
										{ renderResultIcon( matchedResult.icon ) }
									</span>
								</div>
							) }
							<h3 className="bpsc-lqs-result-heading bpsc-lqs-s5-result-heading">
								{ matchedResult.heading }
							</h3>
							{ matchedResult.description && (
								<p className="bpsc-lqs-result-desc bpsc-lqs-s5-result-desc">
									{ matchedResult.description }
								</p>
							) }
							{ matchedResult.ctaLabel && (
								<a
									href={ safeHref( matchedResult.ctaUrl || '#' ) }
									target={ matchedResult.ctaNewTab ? '_blank' : '_self' }
									rel={ matchedResult.ctaNewTab ? 'noopener noreferrer' : undefined }
									className="bpsc-lqs-cta-btn bpsc-lqs-s5-cta-btn"
									style={ { borderColor: accent } }
								>
									{ matchedResult.ctaLabel }
									<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ arrowRightIcon }</span>
								</a>
							) }
							{ isRetakeButton && (
								<button type="button" className="bpsc-lqs-retake-btn bpsc-lqs-s5-retake-btn" onClick={ retake }>
									<span className="bpsc-lqs-btn-icon" aria-hidden="true">{ refreshIcon }</span>
									{ retakeLabel || __( 'Retake Quiz', 'section-collection' ) }
								</button>
							) }
						</div>
					</div>
				) }

			</div>
		</section>
	);
};

export default Style5;
