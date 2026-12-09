/**
 * CalcInput — renders a single calculator input row.
 * Supports inputType: 'range' | 'number' | 'select'
 *
 * Props:
 *   input       - Input definition object from block attributes.
 *   value       - Current numeric value (controlled).
 *   onChange    - Callback (newValue: number) => void.
 *   attributes  - Full block attributes (for element toggles + styling).
 */
import { __ } from '@wordpress/i18n';

const CalcInput = ( { input, value, onChange, attributes } ) => {
	const { elements } = attributes || {};
	const showHelper = elements?.isHelperText !== false;
	const showUnit   = elements?.isUnitLabel   !== false;

	const {
		id,
		label,
		helperText,
		inputType,
		min,
		max,
		step,
		unit,
		unitPosition,
		options = [],
	} = input;

	const numValue = Number( value );
	const inputId  = `bpsc-roi-input-${ id }`;
	const labelId  = `${ inputId }-label`;
	const outputId = `${ inputId }-output`;

	// Display value with unit for aria-valuetext
	const unitLabel = showUnit && unit ? unit : '';
	const ariaValueText = unitPosition === 'prefix'
		? `${ unitLabel } ${ numValue }`
		: `${ numValue } ${ unitLabel }`.trim();

	const handleChange = ( e ) => {
		const raw = e.target.value;
		const clamped = clampValue( raw, min, max );
		onChange( clamped );
	};

	const clampValue = ( raw, minV, maxV ) => {
		let num = parseFloat( raw );
		if ( ! Number.isFinite( num ) ) num = Number( input.defaultValue ) || 0;
		if ( Number.isFinite( Number( minV ) ) ) num = Math.max( Number( minV ), num );
		if ( Number.isFinite( Number( maxV ) ) ) num = Math.min( Number( maxV ), num );
		return num;
	};

	const displayValue = unitPosition === 'prefix'
		? `${ showUnit && unit ? unit : '' } ${ numValue }`.trim()
		: `${ numValue }${ showUnit && unit ? ' ' + unit : '' }`.trim();

	return (
		<div className="bpsc-roi-input-row">
			<div className="bpsc-roi-input-top-row">
				<label
					id={ labelId }
					htmlFor={ inputType === 'range' ? undefined : inputId }
					className="bpsc-roi-input-label"
				>
					{ label || __( 'Input', 'section-collection' ) }
				</label>
				{ inputType === 'range' && (
					<output
						id={ outputId }
						htmlFor={ inputId }
						className="bpsc-roi-input-current-value"
						aria-live="polite"
					>
						{ displayValue }
					</output>
				) }
				{ inputType === 'number' && (
					<span className="bpsc-roi-input-current-value" aria-hidden="true">
						{ displayValue }
					</span>
				) }
			</div>

			{ inputType === 'range' && (
				<input
					id={ inputId }
					type="range"
					className="bpsc-roi-slider"
					min={ min }
					max={ max }
					step={ step }
					value={ numValue }
					aria-labelledby={ labelId }
					aria-valuemin={ min }
					aria-valuemax={ max }
					aria-valuenow={ numValue }
					aria-valuetext={ ariaValueText }
					onChange={ handleChange }
				/>
			) }

			{ inputType === 'number' && (
				<div className={ `bpsc-roi-number-wrap${ unitPosition === 'prefix' ? ' bpsc-roi-number-wrap--prefix' : '' }` }>
					{ unitPosition === 'prefix' && showUnit && unit && (
						<span className="bpsc-roi-number-unit bpsc-roi-number-unit--prefix" aria-hidden="true">
							{ unit }
						</span>
					) }
					<input
						id={ inputId }
						type="number"
						className="bpsc-roi-number-input"
						min={ min }
						max={ max }
						step={ step }
						value={ numValue }
						aria-labelledby={ labelId }
						onChange={ handleChange }
					/>
					{ unitPosition === 'suffix' && showUnit && unit && (
						<span className="bpsc-roi-number-unit bpsc-roi-number-unit--suffix" aria-hidden="true">
							{ unit }
						</span>
					) }
				</div>
			) }

			{ inputType === 'select' && options.length > 0 && (
				<div className="bpsc-roi-select-wrap">
					<select
						id={ inputId }
						className="bpsc-roi-select"
						value={ numValue }
						aria-labelledby={ labelId }
						onChange={ handleChange }
					>
						{ options.map( ( opt ) => (
							<option key={ opt.value } value={ opt.value }>
								{ opt.label }
							</option>
						) ) }
					</select>
				</div>
			) }

			{ showHelper && helperText && (
				<p className="bpsc-roi-input-helper" id={ `${ inputId }-helper` }>
					{ helperText }
				</p>
			) }
		</div>
	);
};

export default CalcInput;
