// Style 2 — Dark Glassmorphism
// Self-contained dark navy preset (#0b1120).
// Frosted-glass input panel left; neon-accent primary output right.
// Background panel suppressed — dark preset handles its own colours.
import { __ } from '@wordpress/i18n';
import CalcInput from '../Common/CalcInput';
import CalcOutput from '../Common/CalcOutput';
import ResultsCta from '../Common/ResultsCta';
import { useCalcState } from '../Common/useCalcState';

const Style2 = ( { attributes } ) => {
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
		<section className="bpsc-roi-section bpsc-roi-style-2 bpsc-roi-dark">
			<div className="bpsc-roi-s2-bg-glow" aria-hidden="true"></div>
			<div className="bpsc-roi-container">

				<header className="bpsc-roi-header bpsc-roi-header--center">
					{ elements?.isBadge && content?.badgeText && (
						<div className="bpsc-roi-badge-wrap">
							<span className="bpsc-roi-badge bpsc-roi-badge--dark">{ content.badgeText }</span>
						</div>
					) }
					{ elements?.isTitle && content?.title && (
						<h2 className="bpsc-roi-title bpsc-roi-title--dark bpsc-roi-title--gradient">
							{ content.title }
						</h2>
					) }
					{ elements?.isSubtitle && content?.subtitle && (
						<p className="bpsc-roi-subtitle bpsc-roi-subtitle--dark">{ content.subtitle }</p>
					) }
				</header>

				<div className="bpsc-roi-split-layout">
					{ /* Input Panel — frosted glass */ }
					<div
						className="bpsc-roi-input-panel bpsc-roi-input-panel--dark"
						aria-label={ __( 'Calculator Inputs', 'section-collection' ) }
					>
						{ inputs.map( ( inp ) => (
							<CalcInput
								key={ inp.id }
								input={ inp }
								value={ inputValues[ inp.id ] }
								onChange={ ( v ) => setInput( inp.id, v ) }
								attributes={ attributes }
								isDark={ true }
							/>
						) ) }
					</div>

					{ /* Output Panel — dark neon */ }
					<div
						className="bpsc-roi-output-panel bpsc-roi-output-panel--dark"
						aria-live="polite"
						aria-label={ __( 'Calculated Results', 'section-collection' ) }
					>
						{ showResultsHeading && content?.resultsHeading && (
							<h3 className="bpsc-roi-results-heading bpsc-roi-results-heading--dark">
								{ content.resultsHeading }
							</h3>
						) }

						{ heroOutput && (
							<CalcOutput
								output={ heroOutput }
								value={ computedOutputs[ heroOutput.id ] }
								isDark={ true }
							/>
						) }

						{ normalOutputs.length > 0 && (
							<div className="bpsc-roi-secondary-outputs bpsc-roi-secondary-outputs--dark">
								{ normalOutputs.map( ( out ) => (
									<CalcOutput
										key={ out.id }
										output={ out }
										value={ computedOutputs[ out.id ] }
										isDark={ true }
									/>
								) ) }
							</div>
						) }

						<ResultsCta attributes={ attributes } isDark={ true } />
					</div>
				</div>
			</div>
		</section>
	);
};

export default Style2;
