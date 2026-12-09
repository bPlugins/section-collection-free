// Style 1 — Split Panel Light (Canonical SaaS Pattern)
// Two-column: input panel left, results panel right.
// Section header centred above. CTA + disclaimer inside results panel.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import CalcInput from '../Common/CalcInput';
import CalcOutput from '../Common/CalcOutput';
import ResultsCta from '../Common/ResultsCta';
import { useCalcState } from '../Common/useCalcState';

const Style1 = ( { attributes } ) => {
	const {
		inputs = [],
		outputs = [],
		content,
		elements,
	} = attributes;

	const { inputValues, setInput, computedOutputs } = useCalcState( inputs, outputs );

	const showResultsHeading = elements?.isResultsHeading !== false;

	const heroOutput    = outputs.find( ( o ) => o.emphasis === 'hero' );
	const normalOutputs = outputs.filter( ( o ) => o.emphasis !== 'hero' );

	return (
		<section className="bpsc-roi-section bpsc-roi-style-1">
			<div className="bpsc-roi-container">
				<SectionHeader attributes={ attributes } />

				<div className="bpsc-roi-split-layout">
					{ /* Input Panel */ }
					<div className="bpsc-roi-input-panel" aria-label={ __( 'Calculator Inputs', 'section-collection' ) }>
						{ inputs.map( ( inp ) => (
							<CalcInput
								key={ inp.id }
								input={ inp }
								value={ inputValues[ inp.id ] }
								onChange={ ( v ) => setInput( inp.id, v ) }
								attributes={ attributes }
							/>
						) ) }
					</div>

					{ /* Output Panel */ }
					<div
						className="bpsc-roi-output-panel"
						aria-live="polite"
						aria-label={ __( 'Calculated Results', 'section-collection' ) }
					>
						{ showResultsHeading && content?.resultsHeading && (
							<h3 className="bpsc-roi-results-heading">{ content.resultsHeading }</h3>
						) }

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
			</div>
		</section>
	);
};

export default Style1;
