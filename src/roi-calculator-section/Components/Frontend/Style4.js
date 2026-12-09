// Style 4 — Stepped Wizard
// Multi-step form — inputs divided into wizard steps (wizardStep field).
// Next/Prev navigation, progress bar, results on final step.
// Each step region has role="region" + aria-labelledby; active step has aria-current="step".
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import CalcInput from '../Common/CalcInput';
import CalcOutput from '../Common/CalcOutput';
import ResultsCta from '../Common/ResultsCta';
import { useCalcState } from '../Common/useCalcState';
import { arrowLeftIcon, arrowRightIcon } from '../../utils/icons';

const Style4 = ( { attributes } ) => {
	const {
		inputs = [],
		outputs = [],
		content,
	} = attributes;

	const { inputValues, setInput, computedOutputs } = useCalcState( inputs, outputs );

	// Derive unique wizard steps from inputs
	const stepNumbers = [ ...new Set( inputs.map( ( inp ) => inp.wizardStep || 1 ) ) ].sort( ( a, b ) => a - b );
	const totalSteps  = stepNumbers.length;
	const resultsStep = totalSteps + 1;

	const [ currentStep, setCurrentStep ] = useState( stepNumbers[ 0 ] || 1 );

	const isOnResults = currentStep === resultsStep;
	const currentStepIndex = stepNumbers.indexOf( currentStep );

	const goNext = () => {
		if ( currentStepIndex < stepNumbers.length - 1 ) {
			setCurrentStep( stepNumbers[ currentStepIndex + 1 ] );
		} else if ( ! isOnResults ) {
			setCurrentStep( resultsStep );
		}
	};

	const goPrev = () => {
		if ( isOnResults ) {
			setCurrentStep( stepNumbers[ stepNumbers.length - 1 ] );
		} else if ( currentStepIndex > 0 ) {
			setCurrentStep( stepNumbers[ currentStepIndex - 1 ] );
		}
	};

	const progressPct = isOnResults
		? 100
		: Math.round( ( ( currentStepIndex + 1 ) / ( totalSteps + 1 ) ) * 100 );

	const heroOutput    = outputs.find( ( o ) => o.emphasis === 'hero' );
	const normalOutputs = outputs.filter( ( o ) => o.emphasis !== 'hero' );

	return (
		<section className="bpsc-roi-section bpsc-roi-style-4">
			<div className="bpsc-roi-container">
				<SectionHeader attributes={ attributes } />

				<div className="bpsc-roi-wizard-wrap">

					{ /* Step indicator row */ }
					<div
						className="bpsc-roi-wizard-steps"
						role="list"
						aria-label={ __( 'Calculator steps', 'section-collection' ) }
					>
						{ stepNumbers.map( ( stepNum, idx ) => (
							<div
								key={ stepNum }
								className={ `bpsc-roi-wizard-step-indicator${ currentStep === stepNum ? ' is-active' : '' }${ ( isOnResults || currentStep > stepNum ) ? ' is-done' : '' }` }
								role="listitem"
								aria-current={ currentStep === stepNum ? 'step' : undefined }
							>
								<span className="bpsc-roi-wizard-step-pill">
									{ ( isOnResults || currentStep > stepNum ) ? '✓' : idx + 1 }
								</span>
								<span className="bpsc-roi-wizard-step-label">
									{ __( 'Step', 'section-collection' ) } { idx + 1 }
								</span>
							</div>
						) ) }
						<div
							className={ `bpsc-roi-wizard-step-indicator${ isOnResults ? ' is-active' : '' }` }
							role="listitem"
							aria-current={ isOnResults ? 'step' : undefined }
						>
							<span className="bpsc-roi-wizard-step-pill">
								{ isOnResults ? '✓' : totalSteps + 1 }
							</span>
							<span className="bpsc-roi-wizard-step-label">
								{ __( 'Results', 'section-collection' ) }
							</span>
						</div>
					</div>

					{ /* Progress bar */ }
					<div
						className="bpsc-roi-wizard-progress"
						role="progressbar"
						aria-valuenow={ progressPct }
						aria-valuemin={ 0 }
						aria-valuemax={ 100 }
						aria-label={ __( 'Calculator progress', 'section-collection' ) }
					>
						<div
							className="bpsc-roi-wizard-progress-fill"
							style={ { width: `${ progressPct }%` } }
						></div>
					</div>

					{ /* Step panels */ }
					{ ! isOnResults && stepNumbers.map( ( stepNum, idx ) => {
						const stepInputs = inputs.filter( ( inp ) => ( inp.wizardStep || 1 ) === stepNum );
						const stepId     = `bpsc-roi-wizard-step-${ stepNum }`;
						const headingId  = `${ stepId }-heading`;

						return (
							<div
								key={ stepNum }
								id={ stepId }
								className="bpsc-roi-wizard-panel"
								role="region"
								aria-labelledby={ headingId }
								hidden={ currentStep !== stepNum }
							>
								<h3
									id={ headingId }
									className="bpsc-roi-wizard-panel-heading"
								>
									{ `${ __( 'Step', 'section-collection' ) } ${ idx + 1 }` }
								</h3>

								<div
									className="bpsc-roi-input-panel"
									aria-label={ __( 'Calculator Inputs', 'section-collection' ) }
								>
									{ stepInputs.map( ( inp ) => (
										<CalcInput
											key={ inp.id }
											input={ inp }
											value={ inputValues[ inp.id ] }
											onChange={ ( v ) => setInput( inp.id, v ) }
											attributes={ attributes }
										/>
									) ) }
								</div>
							</div>
						);
					} ) }

					{ /* Results panel */ }
					{ isOnResults && (
						<div
							id="bpsc-roi-wizard-results"
							className="bpsc-roi-wizard-panel"
							role="region"
							aria-labelledby="bpsc-roi-wizard-results-heading"
						>
							<h3
								id="bpsc-roi-wizard-results-heading"
								className="bpsc-roi-wizard-panel-heading"
							>
								{ content?.resultsHeading || __( 'Your Estimated Results', 'section-collection' ) }
							</h3>

							<div
								className="bpsc-roi-output-panel bpsc-roi-output-panel--wizard"
								aria-live="polite"
								aria-label={ __( 'Calculated Results', 'section-collection' ) }
							>
								{ heroOutput && (
									<CalcOutput
										output={ heroOutput }
										value={ computedOutputs[ heroOutput.id ] }
									/>
								) }

								{ normalOutputs.length > 0 && (
									<div className="bpsc-roi-secondary-outputs">
										{ normalOutputs.map( ( out ) => (
											<CalcOutput
												key={ out.id }
												output={ out }
												value={ computedOutputs[ out.id ] }
											/>
										) ) }
									</div>
								) }

								<ResultsCta attributes={ attributes } />
							</div>
						</div>
					) }

					{ /* Wizard navigation */ }
					<div className="bpsc-roi-wizard-nav">
						{ ( currentStepIndex > 0 || isOnResults ) && (
							<button
								type="button"
								className="bpsc-roi-wizard-btn bpsc-roi-wizard-btn--prev"
								onClick={ goPrev }
								aria-label={ __( 'Previous step', 'section-collection' ) }
							>
								{ arrowLeftIcon }
								{ __( 'Back', 'section-collection' ) }
							</button>
						) }
						{ ! isOnResults && (
							<button
								type="button"
								className="bpsc-roi-wizard-btn bpsc-roi-wizard-btn--next"
								onClick={ goNext }
								aria-label={ currentStepIndex < totalSteps - 1
									? __( 'Next step', 'section-collection' )
									: __( 'See results', 'section-collection' )
								}
							>
								{ currentStepIndex < totalSteps - 1
									? __( 'Next', 'section-collection' )
									: __( 'See My Results', 'section-collection' )
								}
								{ arrowRightIcon }
							</button>
						) }
					</div>
				</div>
			</div>
		</section>
	);
};

export default Style4;
