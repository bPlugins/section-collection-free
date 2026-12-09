/**
 * Safe arithmetic formula parser — NO eval(), NO new Function(), NO Function constructor.
 *
 * Implements a classic shunting-yard tokenizer + RPN evaluator that supports:
 *   - Operators:   + - * / % (modulo)
 *   - Parentheses: grouping
 *   - Numeric literals: integers and decimals (e.g. 3.14, 52, 0.5)
 *   - Variable references: bare identifiers like team_size, hourly_rate
 *     (letters, digits, underscore — no dot access, no function calls)
 *
 * Usage:
 *   const result = evaluateFormula( 'team_size * hourly_rate * hours_saved * 52', {
 *     team_size: 25, hourly_rate: 50, hours_saved: 4,
 *   } );
 *   // → 260000
 *
 * Returns `null` if the formula contains an unknown variable or is syntactically invalid.
 */

// ────────────────────────────────────────────────────────
// 1. Tokenizer
// ────────────────────────────────────────────────────────

const TOKEN_NUM = 'NUM';
const TOKEN_VAR = 'VAR';
const TOKEN_OP  = 'OP';
const TOKEN_LP  = 'LP';  // left paren
const TOKEN_RP  = 'RP';  // right paren

/**
 * Tokenize a formula string into an array of token objects.
 * Throws a string error message on unrecognised characters.
 */
function tokenize( formula ) {
	const tokens = [];
	let i = 0;
	const src = formula.trim();

	while ( i < src.length ) {
		const ch = src[ i ];

		// Skip whitespace
		if ( /\s/.test( ch ) ) {
			i++;
			continue;
		}

		// Numeric literal (integer or decimal)
		if ( /[0-9]/.test( ch ) || ( ch === '.' && /[0-9]/.test( src[ i + 1 ] || '' ) ) ) {
			let numStr = '';
			while ( i < src.length && ( /[0-9]/.test( src[ i ] ) || src[ i ] === '.' ) ) {
				numStr += src[ i ];
				i++;
			}
			tokens.push( { type: TOKEN_NUM, value: parseFloat( numStr ) } );
			continue;
		}

		// Variable identifier (letters, digits, underscore — must start with letter or _)
		if ( /[a-zA-Z_]/.test( ch ) ) {
			let id = '';
			while ( i < src.length && /[a-zA-Z0-9_]/.test( src[ i ] ) ) {
				id += src[ i ];
				i++;
			}
			tokens.push( { type: TOKEN_VAR, value: id } );
			continue;
		}

		// Operators
		if ( '+-*/%'.includes( ch ) ) {
			tokens.push( { type: TOKEN_OP, value: ch } );
			i++;
			continue;
		}

		// Parentheses
		if ( ch === '(' ) {
			tokens.push( { type: TOKEN_LP } );
			i++;
			continue;
		}
		if ( ch === ')' ) {
			tokens.push( { type: TOKEN_RP } );
			i++;
			continue;
		}

		// Anything else is rejected
		throw new Error( `Unrecognised character '${ ch }' in formula` );
	}

	return tokens;
}

// ────────────────────────────────────────────────────────
// 2. Operator table
// ────────────────────────────────────────────────────────

const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2 };
const LEFT_ASSOC = { '+': true, '-': true, '*': true, '/': true, '%': true };

// ────────────────────────────────────────────────────────
// 3. Shunting-yard → RPN (Reverse Polish Notation)
// ────────────────────────────────────────────────────────

/**
 * Convert infix token list to postfix (RPN) via shunting-yard algorithm.
 * Handles unary minus (a leading '-' or a '-' after another operator/left-paren
 * is treated as negation by inserting a synthetic zero before it).
 */
function toRPN( tokens ) {
	const output = [];
	const opStack = [];

	// Helper to handle unary minus: transform it to a binary subtraction from zero
	// by tracking whether the previous token could have been a value.
	let prevWasValue = false;

	for ( let i = 0; i < tokens.length; i++ ) {
		const tok = tokens[ i ];

		if ( tok.type === TOKEN_NUM ) {
			output.push( tok );
			prevWasValue = true;
			continue;
		}

		if ( tok.type === TOKEN_VAR ) {
			output.push( tok );
			prevWasValue = true;
			continue;
		}

		if ( tok.type === TOKEN_OP ) {
			// Detect unary minus: '-' not preceded by a value
			if ( tok.value === '-' && ! prevWasValue ) {
				// Push a synthetic zero, then treat '-' as binary subtraction
				output.push( { type: TOKEN_NUM, value: 0 } );
			}

			const op = tok;
			while (
				opStack.length > 0 &&
				opStack[ opStack.length - 1 ].type === TOKEN_OP &&
				(
					( LEFT_ASSOC[ op.value ] && PRECEDENCE[ op.value ] <= PRECEDENCE[ opStack[ opStack.length - 1 ].value ] ) ||
					( ! LEFT_ASSOC[ op.value ] && PRECEDENCE[ op.value ] < PRECEDENCE[ opStack[ opStack.length - 1 ].value ] )
				)
			) {
				output.push( opStack.pop() );
			}
			opStack.push( op );
			prevWasValue = false;
			continue;
		}

		if ( tok.type === TOKEN_LP ) {
			opStack.push( tok );
			prevWasValue = false;
			continue;
		}

		if ( tok.type === TOKEN_RP ) {
			while ( opStack.length > 0 && opStack[ opStack.length - 1 ].type !== TOKEN_LP ) {
				output.push( opStack.pop() );
			}
			if ( opStack.length === 0 ) {
				throw new Error( 'Mismatched parentheses in formula' );
			}
			opStack.pop(); // discard LP
			prevWasValue = true;
			continue;
		}
	}

	while ( opStack.length > 0 ) {
		const top = opStack.pop();
		if ( top.type === TOKEN_LP || top.type === TOKEN_RP ) {
			throw new Error( 'Mismatched parentheses in formula' );
		}
		output.push( top );
	}

	return output;
}

// ────────────────────────────────────────────────────────
// 4. RPN evaluator
// ────────────────────────────────────────────────────────

function evalRPN( rpn, variables ) {
	const stack = [];

	for ( const tok of rpn ) {
		if ( tok.type === TOKEN_NUM ) {
			stack.push( tok.value );
			continue;
		}

		if ( tok.type === TOKEN_VAR ) {
			if ( ! Object.prototype.hasOwnProperty.call( variables, tok.value ) ) {
				throw new Error( `Unknown variable '${ tok.value }' in formula` );
			}
			const v = Number( variables[ tok.value ] );
			stack.push( Number.isFinite( v ) ? v : 0 );
			continue;
		}

		if ( tok.type === TOKEN_OP ) {
			if ( stack.length < 2 ) {
				throw new Error( 'Malformed formula — insufficient operands' );
			}
			const b = stack.pop();
			const a = stack.pop();
			switch ( tok.value ) {
				case '+': stack.push( a + b ); break;
				case '-': stack.push( a - b ); break;
				case '*': stack.push( a * b ); break;
				case '/': stack.push( b !== 0 ? a / b : 0 ); break;
				case '%': stack.push( b !== 0 ? a % b : 0 ); break;
				default: throw new Error( `Unknown operator '${ tok.value }'` );
			}
			continue;
		}
	}

	if ( stack.length !== 1 ) {
		throw new Error( 'Malformed formula — stack has unexpected elements after evaluation' );
	}

	return stack[ 0 ];
}

// ────────────────────────────────────────────────────────
// 5. Public API
// ────────────────────────────────────────────────────────

/**
 * Evaluate a safe arithmetic formula with variable substitution.
 *
 * @param {string} formula   - Arithmetic formula string, variables as bare identifiers.
 * @param {Object} variables - Map of variableId → numeric value.
 * @returns {number|null}    - Computed result, or null on any parse/eval error.
 */
export function evaluateFormula( formula, variables ) {
	if ( ! formula || typeof formula !== 'string' ) {
		return null;
	}
	try {
		const tokens = tokenize( formula );
		const rpn    = toRPN( tokens );
		const result = evalRPN( rpn, variables );
		return Number.isFinite( result ) ? result : null;
	} catch {
		return null;
	}
}

/**
 * Validate that all variable references in a formula exist in knownIds.
 *
 * @param {string}   formula  - Formula string.
 * @param {string[]} knownIds - Array of known variable id strings.
 * @returns {{ valid: boolean, unknownVars: string[] }}
 */
export function validateFormula( formula, knownIds ) {
	if ( ! formula || typeof formula !== 'string' ) {
		return { valid: false, unknownVars: [] };
	}
	try {
		const tokens = tokenize( formula );
		const unknownVars = tokens
			.filter( ( t ) => t.type === TOKEN_VAR && ! knownIds.includes( t.value ) )
			.map( ( t ) => t.value );
		return { valid: unknownVars.length === 0, unknownVars };
	} catch {
		return { valid: false, unknownVars: [] };
	}
}

/**
 * Format a computed number for display.
 *
 * @param {number}  value
 * @param {string}  format           - 'number' | 'currency' | 'percent'
 * @param {number}  decimals         - Decimal places.
 * @param {string}  currencySymbol   - e.g. '$'
 * @param {string}  currencyPosition - 'prefix' | 'suffix'
 * @returns {string}
 */
export function formatOutputValue( value, format, decimals, currencySymbol, currencyPosition ) {
	if ( value === null || ! Number.isFinite( value ) ) {
		return '—';
	}

	const d = Number.isFinite( Number( decimals ) ) ? Number( decimals ) : 0;
	const formatted = new Intl.NumberFormat( undefined, {
		minimumFractionDigits: d,
		maximumFractionDigits: d,
	} ).format( value );

	if ( format === 'currency' ) {
		const sym = currencySymbol || '$';
		return currencyPosition === 'suffix' ? `${ formatted } ${ sym }` : `${ sym }${ formatted }`;
	}

	if ( format === 'percent' ) {
		return `${ formatted }%`;
	}

	return formatted;
}
