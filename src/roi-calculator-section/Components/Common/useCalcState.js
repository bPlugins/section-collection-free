/**
 * useCalcState — shared React hook for calculator input state + computed outputs.
 *
 * Returns:
 *   inputValues  - { [inputId]: number }
 *   setInput     - ( id, value ) => void
 *   computedOutputs - { [outputId]: string } (pre-formatted strings)
 */
import { useState, useMemo } from '@wordpress/element';
import { buildInitialValues, buildVariableMap } from '../../utils/functions';
import { evaluateFormula, formatOutputValue } from '../../utils/formulaParser';

export const useCalcState = ( inputs, outputs ) => {
	const [ inputValues, setInputValues ] = useState( () =>
		buildInitialValues( inputs )
	);

	const setInput = ( id, value ) => {
		setInputValues( ( prev ) => ( { ...prev, [ id ]: value } ) );
	};

	const computedOutputs = useMemo( () => {
		const vars = buildVariableMap( inputs, inputValues );
		const result = {};
		( outputs || [] ).forEach( ( out ) => {
			const raw = evaluateFormula( out.formula, vars );
			result[ out.id ] = formatOutputValue(
				raw,
				out.format || 'number',
				out.decimals ?? 0,
				out.currencySymbol || '$',
				out.currencyPosition || 'prefix'
			);
		} );
		return result;
	}, [ inputs, outputs, inputValues ] );

	return { inputValues, setInput, computedOutputs };
};
