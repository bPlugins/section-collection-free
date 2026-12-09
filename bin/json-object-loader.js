/**
 * Emit large JSON as a JS OBJECT LITERAL instead of webpack's default
 * `JSON.parse('…one huge string…')`.
 *
 * Why: wordpress.org's automated security review reads JavaScript one SOURCE
 * LINE at a time with a 90,000-token budget. Minified output is one line per
 * chunk, and a `JSON.parse` string literal is a single token that the minifier
 * physically cannot wrap — so bpl-tools' 3.2 MB of icon JSON produced one
 * unbreakable 1.7 MB line and the release was blocked.
 *
 * As an object literal the same data is thousands of tokens, so terser's
 * `format.max_line_len` can insert newlines between entries. Identical runtime
 * value, identical bytes on disk — just wrapped.
 */
module.exports = function jsonObjectLoader( source ) {
	this.cacheable && this.cacheable();
	// JSON is a syntactic subset of JS, so the text is already a valid literal.
	return 'module.exports = ' + source + ';';
};
