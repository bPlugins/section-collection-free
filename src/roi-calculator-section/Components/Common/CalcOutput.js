/**
 * CalcOutput — renders a single computed output metric.
 *
 * Props:
 *   output      - Output definition object from block attributes.
 *   value       - Pre-formatted string value to display (null → '—').
 *   isDark      - Boolean; dark preset applies dark-mode classes.
 *   isPreview   - Boolean; render compact preview in editor.
 */
const CalcOutput = ( { output, value, isDark = false } ) => {
	const {
		label,
		description,
		emphasis,
	} = output;

	const isHero = emphasis === 'hero';
	const displayValue = value !== null && value !== undefined ? value : '—';
	const baseClass = `bpsc-roi-output bpsc-roi-output--${ isHero ? 'hero' : 'normal' }${ isDark ? ' bpsc-roi-output--dark' : '' }`;

	return (
		<div className={ baseClass }>
			<div className="bpsc-roi-output-value-wrap">
				<span className="bpsc-roi-output-value" aria-atomic="true">
					{ displayValue }
				</span>
			</div>
			{ label && (
				<p className="bpsc-roi-output-label">{ label }</p>
			) }
			{ description && (
				<p className="bpsc-roi-output-description">{ description }</p>
			) }
		</div>
	);
};

export default CalcOutput;
