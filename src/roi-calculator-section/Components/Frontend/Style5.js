// Style 5 — Minimal Inline Trust Strip
// Compact single-row: inline inputs (number fields) with dividers,
// primary output displayed inline, trust strip text below.
import { __ } from '@wordpress/i18n';
import CalcInput from '../Common/CalcInput';
import { useCalcState } from '../Common/useCalcState';

const Style5 = ( { attributes } ) => {
	const {
		inputs = [],
		outputs = [],
		content,
		elements,
	} = attributes;

	const { inputValues, setInput, computedOutputs } = useCalcState( inputs, outputs );

	const heroOutput = outputs.find( ( o ) => o.emphasis === 'hero' );
	const showTrust  = elements?.isTrustText;

	return (
		<section className="bpsc-roi-section bpsc-roi-style-5">
			<div className="bpsc-roi-container">
				<div className="bpsc-roi-s5-strip">
					{ /* Inline inputs */ }
					<div
						className="bpsc-roi-s5-inputs"
						aria-label={ __( 'Calculator Inputs', 'section-collection' ) }
					>
						{ inputs.map( ( inp, idx ) => (
							<>
								{ idx > 0 && (
									<span key={ `divider-${ inp.id }` } className="bpsc-roi-s5-divider" aria-hidden="true"></span>
								) }
								<div key={ inp.id } className="bpsc-roi-s5-input-item">
									<CalcInput
										input={ { ...inp, inputType: 'number' } }
										value={ inputValues[ inp.id ] }
										onChange={ ( v ) => setInput( inp.id, v ) }
										attributes={ attributes }
									/>
								</div>
							</>
						) ) }
					</div>

					{ /* Primary output inline */ }
					{ heroOutput && (
						<div
							className="bpsc-roi-s5-result"
							aria-live="polite"
							aria-label={ __( 'Calculated Result', 'section-collection' ) }
						>
							<span className="bpsc-roi-s5-result-value" aria-atomic="true">
								{ computedOutputs[ heroOutput.id ] }
							</span>
							{ heroOutput.label && (
								<span className="bpsc-roi-s5-result-label">{ heroOutput.label }</span>
							) }
						</div>
					) }
				</div>

				{ /* Trust strip */ }
				{ showTrust && content?.trustText && (
					<p className="bpsc-roi-s5-trust">{ content.trustText }</p>
				) }
			</div>
		</section>
	);
};

export default Style5;
