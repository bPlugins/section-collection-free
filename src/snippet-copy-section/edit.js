/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls, BlockControls } from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	TextareaControl,
	SelectControl,
	RangeControl,
	ToggleControl,
	Button,
	ButtonGroup,
	ToolbarGroup,
	ToolbarButton,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { useState, useCallback } from '@wordpress/element';
import { SVG, Path } from '@wordpress/primitives';
import { chevronUp, chevronDown, trash, pages, alignLeft, alignCenter, alignRight } from '@wordpress/icons';

import './editor.scss';

/**
 * Custom preview toggle icon (eye icon).
 */
const previewIcon = (
	<SVG xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
		<Path d="M3.99 11.998c2.073-3.032 4.893-5 8.01-5s5.937 1.968 8.01 5c-2.073 3.032-4.893 5-8.01 5s-5.937-1.968-8.01-5Zm8.01-3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
	</SVG>
);

/**
 * Generates a unique snippet ID.
 *
 * @return {string} A unique ID string.
 */
function generateId() {
	return 'snippet-' + Date.now() + '-' + Math.random().toString( 36 ).slice( 2, 9 );
}

/**
 * Language options for the language selector.
 */
const LANGUAGE_OPTIONS = [
	{ label: __( 'None', 'section-collection' ), value: '' },
	{ label: 'JavaScript', value: 'js' },
	{ label: 'TypeScript', value: 'ts' },
	{ label: 'HTML', value: 'html' },
	{ label: 'CSS', value: 'css' },
	{ label: 'SCSS', value: 'scss' },
	{ label: 'PHP', value: 'php' },
	{ label: 'Python', value: 'python' },
	{ label: 'Ruby', value: 'ruby' },
	{ label: 'Bash', value: 'bash' },
	{ label: 'SQL', value: 'sql' },
	{ label: 'JSON', value: 'json' },
	{ label: 'XML', value: 'xml' },
	{ label: 'Markdown', value: 'md' },
	{ label: 'YAML', value: 'yaml' },
	{ label: 'Go', value: 'go' },
	{ label: 'Rust', value: 'rust' },
	{ label: 'Java', value: 'java' },
	{ label: 'C#', value: 'csharp' },
	{ label: __( 'Text', 'section-collection' ), value: 'text' },
];

/**
 * Traffic lights component (macOS-style dots).
 *
 * @return {Element} The traffic lights element.
 */
function TrafficLights() {
	return (
		<div className="snippet-copy-block__traffic-lights" aria-hidden="true">
			<span className="snippet-copy-block__traffic-dot snippet-copy-block__traffic-dot--red"></span>
			<span className="snippet-copy-block__traffic-dot snippet-copy-block__traffic-dot--yellow"></span>
			<span className="snippet-copy-block__traffic-dot snippet-copy-block__traffic-dot--green"></span>
		</div>
	);
}

/**
 * The edit function describes the structure of the block in the editor.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Function to set attributes.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const {
		sectionTitle,
		sectionDescription,
		sectionAlignment,
		theme,
		buttonStyle,
		fontSize,
		showLineNumbers,
		showTrafficLights,
		snippetMaxWidth,
		snippetGap,
		snippets,
	} = attributes;

	const blockProps = useBlockProps();

	const [ copiedIndex, setCopiedIndex ] = useState( -1 );
	const [ isPreview, setIsPreview ] = useState( false );

	const cardStyle = snippetMaxWidth ? { maxWidth: snippetMaxWidth } : {};
	const cardsStyle = snippetGap ? { gap: snippetGap } : {};

	/**
	 * Updates a specific snippet in the array.
	 *
	 * @param {number} index Snippet index.
	 * @param {Object} data  Partial snippet data.
	 */
	const updateSnippet = useCallback(
		( index, data ) => {
			const updated = snippets.map( ( snippet, i ) =>
				i === index ? { ...snippet, ...data } : snippet
			);
			setAttributes( { snippets: updated } );
		},
		[ snippets, setAttributes ]
	);

	/**
	 * Adds a new empty snippet card.
	 */
	const addSnippet = useCallback( () => {
		setAttributes( {
			snippets: [
				...snippets,
				{
					id: generateId(),
					title: '',
					language: '',
					content: '',
				},
			],
		} );
	}, [ snippets, setAttributes ] );

	/**
	 * Removes a snippet at the given index.
	 *
	 * @param {number} index Snippet index.
	 */
	const removeSnippet = useCallback(
		( index ) => {
			if ( snippets.length <= 1 ) {
				return;
			}
			const updated = snippets.filter( ( _, i ) => i !== index );
			setAttributes( { snippets: updated } );
		},
		[ snippets, setAttributes ]
	);

	/**
	 * Moves a snippet up or down.
	 *
	 * @param {number} index     Current index.
	 * @param {number} direction -1 for up, 1 for down.
	 */
	const moveSnippet = useCallback(
		( index, direction ) => {
			const newIndex = index + direction;
			if ( newIndex < 0 || newIndex >= snippets.length ) {
				return;
			}
			const updated = [ ...snippets ];
			const temp = updated[ index ];
			updated[ index ] = updated[ newIndex ];
			updated[ newIndex ] = temp;
			setAttributes( { snippets: updated } );
		},
		[ snippets, setAttributes ]
	);

	/**
	 * Copies snippet content to clipboard in the editor.
	 *
	 * @param {number} index Snippet index.
	 */
	const handleEditorCopy = useCallback(
		( index ) => {
			const text = snippets[ index ]?.content || '';
			if ( navigator.clipboard && navigator.clipboard.writeText ) {
				navigator.clipboard.writeText( text ).then( () => {
					setCopiedIndex( index );
					setTimeout( () => setCopiedIndex( -1 ), 2000 );
				} );
			}
		},
		[ snippets ]
	);

	/**
	 * Duplicates a snippet at the given index.
	 *
	 * @param {number} index Snippet index.
	 */
	const duplicateSnippet = useCallback(
		( index ) => {
			const original = snippets[ index ];
			const duplicate = {
				...original,
				id: generateId(),
				title: original.title ? original.title + ' (copy)' : '',
			};
			const updated = [
				...snippets.slice( 0, index + 1 ),
				duplicate,
				...snippets.slice( index + 1 ),
			];
			setAttributes( { snippets: updated } );
		},
		[ snippets, setAttributes ]
	);

	/**
	 * Renders line numbers for a snippet.
	 *
	 * @param {string} content The snippet content.
	 * @return {string[]} Array of line number strings.
	 */
	const getLineNumbers = ( content ) => {
		const lines = content ? content.split( '\n' ) : [ '' ];
		return lines.map( ( _, i ) => String( i + 1 ) );
	};

	/**
	 * Renders line numbers for preview mode.
	 *
	 * @param {string} content The snippet content.
	 * @return {number} Number of lines.
	 */
	const getLineCount = ( content ) => {
		return content ? content.split( '\n' ).length : 1;
	};

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon={ previewIcon }
						label={ isPreview ? __( 'Exit Preview', 'section-collection' ) : __( 'Toggle Preview', 'section-collection' ) }
						isActive={ isPreview }
						onClick={ () => setIsPreview( ! isPreview ) }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody
					title={ __( 'Section Settings', 'section-collection' ) }
					initialOpen={ true }
				>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Section Title', 'section-collection' ) }
						value={ sectionTitle }
						onChange={ ( value ) =>
							setAttributes( { sectionTitle: value } )
						}
						placeholder={ __(
							'e.g. Quick Start Guide',
							'section-collection'
						) }
					/>
					<TextareaControl
						__nextHasNoMarginBottom
						label={ __( 'Section Description', 'section-collection' ) }
						value={ sectionDescription }
						onChange={ ( value ) =>
							setAttributes( { sectionDescription: value } )
						}
						placeholder={ __(
							'Brief description of these snippets…',
							'section-collection'
						) }
					/>
					<div className="snippet-copy-block__alignment-control">
						<p className="components-base-control__label" style={ { marginBottom: '8px', fontSize: '11px', fontWeight: 500, textTransform: 'uppercase' } }>
							{ __( 'Title & Description Alignment', 'section-collection' ) }
						</p>
						<ButtonGroup>
							<Button
								icon={ alignLeft }
								label={ __( 'Align left', 'section-collection' ) }
								isPressed={ sectionAlignment === 'left' }
								onClick={ () => setAttributes( { sectionAlignment: 'left' } ) }
							/>
							<Button
								icon={ alignCenter }
								label={ __( 'Align center', 'section-collection' ) }
								isPressed={ sectionAlignment === 'center' }
								onClick={ () => setAttributes( { sectionAlignment: 'center' } ) }
							/>
							<Button
								icon={ alignRight }
								label={ __( 'Align right', 'section-collection' ) }
								isPressed={ sectionAlignment === 'right' }
								onClick={ () => setAttributes( { sectionAlignment: 'right' } ) }
							/>
						</ButtonGroup>
					</div>
				</PanelBody>
				<PanelBody
					title={ __( 'Layout', 'section-collection' ) }
					initialOpen={ true }
				>
					<UnitControl
						__nextHasNoMarginBottom
						label={ __( 'Snippet Max Width', 'section-collection' ) }
						help={ __( 'Leave empty for full width.', 'section-collection' ) }
						value={ snippetMaxWidth }
						onChange={ ( value ) =>
							setAttributes( { snippetMaxWidth: value } )
						}
						units={ [
							{ value: 'px', label: 'px', default: 800 },
							{ value: '%', label: '%', default: 80 },
							{ value: 'rem', label: 'rem', default: 50 },
							{ value: 'em', label: 'em', default: 50 },
						] }
						min={ 0 }
					/>
					<UnitControl
						__nextHasNoMarginBottom
						label={ __( 'Gap Between Snippets', 'section-collection' ) }
						help={ __( 'Spacing between snippet cards.', 'section-collection' ) }
						value={ snippetGap }
						onChange={ ( value ) =>
							setAttributes( { snippetGap: value } )
						}
						units={ [
							{ value: 'px', label: 'px', default: 16 },
							{ value: 'rem', label: 'rem', default: 1 },
							{ value: 'em', label: 'em', default: 1 },
						] }
						min={ 0 }
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Appearance', 'section-collection' ) }
					initialOpen={ true }
				>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Theme', 'section-collection' ) }
						value={ theme }
						options={ [
							{
								label: __( 'Dark', 'section-collection' ),
								value: 'dark',
							},
							{
								label: __( 'Light', 'section-collection' ),
								value: 'light',
							},
							{
								label: __( 'Auto (System)', 'section-collection' ),
								value: 'auto',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { theme: value } )
						}
					/>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Button Style', 'section-collection' ) }
						value={ buttonStyle }
						options={ [
							{
								label: __( 'Rounded', 'section-collection' ),
								value: 'rounded',
							},
							{
								label: __( 'Square', 'section-collection' ),
								value: 'square',
							},
							{
								label: __( 'Minimal', 'section-collection' ),
								value: 'minimal',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { buttonStyle: value } )
						}
					/>
					<RangeControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Code Font Size (px)', 'section-collection' ) }
						value={ fontSize }
						onChange={ ( value ) =>
							setAttributes( { fontSize: value } )
						}
						min={ 10 }
						max={ 24 }
						step={ 1 }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show Line Numbers', 'section-collection' ) }
						checked={ showLineNumbers }
						onChange={ ( value ) =>
							setAttributes( { showLineNumbers: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show Window Dots', 'section-collection' ) }
						help={ __( 'Display macOS-style red, yellow, green dots on each snippet card.', 'section-collection' ) }
						checked={ showTrafficLights }
						onChange={ ( value ) =>
							setAttributes( { showTrafficLights: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
			<div className={ `snippet-copy-block snippet-copy-block__inner theme-${ theme } button-style-${ buttonStyle }` }>
				{ sectionTitle && (
					<div className={ `snippet-copy-block__header snippet-copy-block__header--align-${ sectionAlignment || 'left' }` }>
						<h3 className="snippet-copy-block__title">
							{ sectionTitle }
						</h3>
						{ sectionDescription && (
							<p className="snippet-copy-block__description">
								{ sectionDescription }
							</p>
						) }
					</div>
				) }

				{ isPreview ? (
					<div className="snippet-copy-block__cards" style={ cardsStyle }>
						{ snippets.map( ( snippet, index ) => {
							if (
								! snippet.content.trim() &&
								! snippet.title.trim()
							) {
								return null;
							}
							const lineCount = getLineCount( snippet.content );
							return (
								<div
									key={ snippet.id || index }
									className="snippet-copy-block__card"
									style={ cardStyle }
								>
									<div className="snippet-copy-block__card-header">
										{ showTrafficLights && <TrafficLights /> }
										{ snippet.title && (
											<span className="snippet-copy-block__card-title">
												{ snippet.title }
											</span>
										) }
										{ snippet.language && (
											<span className="snippet-copy-block__language-badge">
												{ snippet.language.toUpperCase() }
											</span>
										) }
										<div className="snippet-copy-block__card-header-right">
											<button
												type="button"
												className={
													'snippet-copy-block__copy-button' +
													( copiedIndex === index
														? ' is-copied'
														: '' )
												}
												onClick={ () =>
													handleEditorCopy( index )
												}
												aria-label={ __(
													'Copy to clipboard',
													'section-collection'
												) }
											>
												<span className="snippet-copy-block__copy-icon-wrap">
													<svg
														xmlns="http://www.w3.org/2000/svg"
														viewBox="0 0 24 24"
														fill="none"
														stroke="currentColor"
														strokeWidth="2"
														strokeLinecap="round"
														strokeLinejoin="round"
														className="snippet-copy-block__copy-icon"
													>
														{ copiedIndex === index ? (
															<polyline points="20 6 9 17 4 12" />
														) : (
															<>
																<rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
																<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
															</>
														) }
													</svg>
												</span>
												<span className="snippet-copy-block__copy-label">
													{ copiedIndex === index
														? __( 'Copied!', 'section-collection' )
														: __( 'Copy', 'section-collection' ) }
												</span>
											</button>
										</div>
									</div>
									<div className="snippet-copy-block__card-body">
										{ showLineNumbers && (
											<div
												className="snippet-copy-block__line-numbers"
												aria-hidden="true"
												style={ { fontSize: fontSize + 'px' } }
											>
												{ Array.from( { length: lineCount }, ( _, i ) => (
													<span key={ i }>{ i + 1 }</span>
												) ) }
											</div>
										) }
										<pre
											className="snippet-copy-block__code-content"
											style={ { fontSize: fontSize + 'px' } }
										>
											<code>{ snippet.content }</code>
										</pre>
									</div>
								</div>
							);
						} ) }
					</div>
				) : (
					<div className="snippet-copy-block__cards" style={ cardsStyle }>
						{ snippets.map( ( snippet, index ) => (
							<div
								key={ snippet.id || index }
								className="snippet-copy-block__card"
								style={ cardStyle }
							>
								<div className="snippet-copy-block__card-header">
									{ showTrafficLights && <TrafficLights /> }
									<div className="snippet-copy-block__card-header-left">
										<TextControl
											__nextHasNoMarginBottom
											__next40pxDefaultSize
											value={ snippet.title }
											onChange={ ( value ) =>
												updateSnippet( index, {
													title: value,
												} )
											}
											placeholder={ __(
												'Snippet title (optional)',
												'section-collection'
											) }
											className="snippet-copy-block__title-input"
										/>
										<SelectControl
											__nextHasNoMarginBottom
											__next40pxDefaultSize
											value={ snippet.language }
											options={ LANGUAGE_OPTIONS }
											onChange={ ( value ) =>
												updateSnippet( index, {
													language: value,
												} )
											}
											className="snippet-copy-block__language-select"
										/>
									</div>
									<div className="snippet-copy-block__card-actions">
										<Button
											icon={ chevronUp }
											label={ __(
												'Move up',
												'section-collection'
											) }
											onClick={ () =>
												moveSnippet( index, -1 )
											}
											disabled={ index === 0 }
											size="small"
											className="snippet-copy-block__move-btn"
										>
											{ __( 'Up', 'section-collection' ) }
										</Button>
										<Button
											icon={ chevronDown }
											label={ __(
												'Move down',
												'section-collection'
											) }
											onClick={ () =>
												moveSnippet( index, 1 )
											}
											disabled={
												index === snippets.length - 1
											}
											size="small"
											className="snippet-copy-block__move-btn"
										>
											{ __( 'Down', 'section-collection' ) }
										</Button>
										<Button
											icon={ pages }
											label={ __(
												'Duplicate snippet',
												'section-collection'
											) }
											onClick={ () =>
												duplicateSnippet( index )
											}
											size="small"
											className="snippet-copy-block__duplicate-btn"
										>
											{ __( 'Duplicate', 'section-collection' ) }
										</Button>
										{ snippets.length > 1 && (
											<Button
												icon={ trash }
												label={ __(
													'Remove snippet',
													'section-collection'
												) }
												onClick={ () =>
													removeSnippet( index )
												}
												isDestructive
												size="small"
												className="snippet-copy-block__remove-btn"
											>
												{ __( 'Delete', 'section-collection' ) }
											</Button>
										) }
									</div>
								</div>
								<div className="snippet-copy-block__card-body">
									{ showLineNumbers && snippet.content && (
										<div
											className="snippet-copy-block__line-numbers"
											aria-hidden="true"
											style={ { fontSize: fontSize + 'px' } }
										>
											{ getLineNumbers(
												snippet.content
											).map( ( num ) => (
												<span key={ num }>{ num }</span>
											) ) }
										</div>
									) }
									<textarea
										className="snippet-copy-block__code-input"
										value={ snippet.content }
										onChange={ ( event ) =>
											updateSnippet( index, {
												content: event.target.value,
											} )
										}
										placeholder={ __(
											'Paste or type your code/text here…',
											'section-collection'
										) }
										style={ { fontSize: fontSize + 'px' } }
										rows={ 5 }
									/>
								</div>
								{ copiedIndex === index && (
									<div className="snippet-copy-block__toast">
										{ __( 'Copied!', 'section-collection' ) }
									</div>
								) }
							</div>
						) ) }
					</div>
				) }

				{ ! isPreview && (
					<div className="snippet-copy-block__add-row">
						<Button
							variant="secondary"
							icon="plus-alt2"
							onClick={ addSnippet }
							className="snippet-copy-block__add-btn"
						>
							{ __( 'Add Snippet', 'section-collection' ) }
						</Button>
					</div>
				) }
			</div>
			</div>
		</>
	);
}
