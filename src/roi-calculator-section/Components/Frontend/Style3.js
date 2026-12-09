// Style 3 — Centred Stacked (Full-Width)
// Inputs stacked vertically in a single centred column above a
// full-width output row (primary metric flanked by secondary metrics).
// CTA below the output row.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import CalcInput from '../Common/CalcInput';
import CalcOutput from '../Common/CalcOutput';
import ResultsCta from '../Common/ResultsCta';
import { useCalcState } from '../Common/useCalcState';

const Style3 = ( { attributes } ) => {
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
		<section className="bpsc-roi-section bpsc-roi-style-3">
			<div className="bpsc-roi-container">
				<SectionHeader attributes={ attributes } />

				{ /* Inputs stack */ }
				<div
					className="bpsc-roi-input-panel bpsc-roi-input-panel--stacked"
					aria-label={ __( 'Calculator Inputs', 'section-collection' ) }
				>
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

				{ /* Results row */ }
				<div
					className="bpsc-roi-output-panel bpsc-roi-output-panel--row"
					aria-live="polite"
					aria-label={ __( 'Calculated Results', 'section-collection' ) }
				>
					{ showResultsHeading && content?.resultsHeading && (
						<h3 className="bpsc-roi-results-heading bpsc-roi-results-heading--center">
							{ content.resultsHeading }
						</h3>
					) }

					<div className="bpsc-roi-s3-outputs">
						{ heroOutput && (
							<CalcOutput
								output={ heroOutput }
								value={ computedOutputs[ heroOutput.id ] }
							/>
						) }
						{ normalOutputs.map( ( out ) => (
							<CalcOutput
								key={ out.id }
								output={ out }
								value={ computedOutputs[ out.id ] }
							/>
						) ) }
					</div>
				</div>

				<ResultsCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style3;
