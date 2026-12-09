import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	Button,
	TextareaControl,
	__experimentalInputControl as InputControl,
	Notice,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, Label } from '../../../../../../../bpl-tools/Components';
import { produce } from 'immer';
import { updateData, genId } from '../../../../utils/functions';
import { validateFormula } from '../../../../utils/formulaParser';
import {
	themeStyleOptions,
	headerAlignOptions,
	inputTypeOptions,
	unitPositionOptions,
	outputFormatOptions,
	currencyPositionOptions,
	outputEmphasisOptions,
	wizardStepOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		inputs = [],
		outputs = [],
	} = attributes;

	const theme = themeStyle?.theme || 'style-1';
	const isWizard = theme === 'style-4';
	const knownInputIds = inputs.map( ( inp ) => inp.id );

	// ── Input helpers ──
	const updateInput = ( idx, key, value ) => {
		const updated = produce( inputs, ( draft ) => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { inputs: updated } );
	};

	const addInput = () => {
		const newId = genId( 'input' );
		setAttributes( {
			inputs: [
				...inputs,
				{
					id:           newId,
					label:        __( 'New Input', 'section-collection' ),
					helperText:   '',
					inputType:    'range',
					min:          0,
					max:          100,
					step:         1,
					defaultValue: 50,
					unit:         '',
					unitPosition: 'suffix',
					wizardStep:   1,
					options:      [],
				},
			],
		} );
	};

	const removeInput = ( idx ) => {
		setAttributes( { inputs: inputs.filter( ( _, i ) => i !== idx ) } );
	};

	// ── Output helpers ──
	const updateOutput = ( idx, key, value ) => {
		const updated = produce( outputs, ( draft ) => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { outputs: updated } );
	};

	const addOutput = () => {
		setAttributes( {
			outputs: [
				...outputs,
				{
					id:               genId( 'output' ),
					label:            __( 'New Output', 'section-collection' ),
					formula:          '',
					format:           'number',
					decimals:         0,
					currencySymbol:   '$',
					currencyPosition: 'prefix',
					emphasis:         'normal',
					description:      '',
				},
			],
		} );
	};

	const removeOutput = ( idx ) => {
		setAttributes( { outputs: outputs.filter( ( _, i ) => i !== idx ) } );
	};

	return (
		<>
			{ /* Theme Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Theme Style', 'section-collection' ) }
				initialOpen={ true }
			>
				<SelectControl
					label={ __( 'Select Style', 'section-collection' ) }
					value={ theme }
					options={ themeStyleOptions }
					onChange={ ( val ) =>
						setAttributes( { themeStyle: updateData( themeStyle, val, 'theme' ) } )
					}
				/>
			</PanelBody>

			{ /* Section Header */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Header', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
					value={ content?.headerAlign || 'center' }
					options={ headerAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'headerAlign' ) } )
					}
				/>

				<ToggleControl
					className="mt10"
					label={ __( 'Show Badge', 'section-collection' ) }
					checked={ elements?.isBadge !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ elements?.isBadge !== false && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'Calculate Your ROI', 'section-collection' ) }
						value={ content?.badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ elements?.isTitle !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ elements?.isTitle !== false && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'See How Much You Could Save', 'section-collection' ) }
						value={ content?.title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ elements?.isSubtitle !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ elements?.isSubtitle !== false && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'Adjust the inputs below to see a personalised estimate.', 'section-collection' ) }
						value={ content?.subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }

				<InputControl
					className="mt10"
					label={ __( 'Results Heading', 'section-collection' ) }
					placeholder={ __( 'Your Estimated Results', 'section-collection' ) }
					value={ content?.resultsHeading }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'resultsHeading' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Results Heading', 'section-collection' ) }
					checked={ elements?.isResultsHeading !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isResultsHeading' ) } )
					}
				/>
			</PanelBody>

			{ /* Inputs Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Calculator Inputs', 'section-collection' ) }
				initialOpen={ false }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '12px' } }>
					{ __( 'Define the inputs users can adjust. Each input ID is used as a variable in output formulas.', 'section-collection' ) }
				</p>

				{ inputs.map( ( inp, idx ) => (
					<PanelBody
						key={ inp.id || idx }
						className="bPlPanelBody"
						title={ inp.label || `${ __( 'Input', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<InputControl
							label={ __( 'Input ID (used in formulas)', 'section-collection' ) }
							placeholder={ __( 'team_size', 'section-collection' ) }
							value={ inp.id }
							onChange={ ( val ) => updateInput( idx, 'id', val ) }
						/>
						<p style={ { fontSize: '11px', color: '#9ca3af', marginTop: '4px' } }>
							{ __( 'Use letters, numbers, underscores only. No spaces.', 'section-collection' ) }
						</p>

						<InputControl
							className="mt10"
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'Team Size', 'section-collection' ) }
							value={ inp.label }
							onChange={ ( val ) => updateInput( idx, 'label', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Helper Text (optional)', 'section-collection' ) }
							placeholder={ __( 'Short description under the control', 'section-collection' ) }
							value={ inp.helperText }
							onChange={ ( val ) => updateInput( idx, 'helperText', val ) }
						/>

						<SelectControl
							className="mt10"
							label={ __( 'Input Type', 'section-collection' ) }
							value={ inp.inputType || 'range' }
							options={ inputTypeOptions }
							onChange={ ( val ) => updateInput( idx, 'inputType', val ) }
						/>

						{ inp.inputType !== 'select' && (
							<>
								<InputControl
									className="mt10"
									label={ __( 'Minimum Value', 'section-collection' ) }
									type="number"
									value={ inp.min }
									onChange={ ( val ) => updateInput( idx, 'min', Number( val ) ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'Maximum Value', 'section-collection' ) }
									type="number"
									value={ inp.max }
									onChange={ ( val ) => updateInput( idx, 'max', Number( val ) ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'Step', 'section-collection' ) }
									type="number"
									value={ inp.step }
									onChange={ ( val ) => updateInput( idx, 'step', Number( val ) ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'Default Value', 'section-collection' ) }
									type="number"
									value={ inp.defaultValue }
									onChange={ ( val ) => updateInput( idx, 'defaultValue', Number( val ) ) }
								/>
							</>
						) }

						{ inp.inputType === 'select' && (
							<>
								<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
									{ __( 'Select Options', 'section-collection' ) }
								</p>
								{ ( inp.options || [] ).map( ( opt, optIdx ) => (
									<div key={ optIdx } style={ { display: 'flex', gap: '8px', marginBottom: '6px', alignItems: 'flex-end' } }>
										<InputControl
											label={ optIdx === 0 ? __( 'Label', 'section-collection' ) : undefined }
											placeholder={ __( 'Option label', 'section-collection' ) }
											value={ opt.label }
											onChange={ ( val ) => {
												const updated = produce( inputs, ( draft ) => {
													draft[ idx ].options[ optIdx ].label = val;
												} );
												setAttributes( { inputs: updated } );
											} }
										/>
										<InputControl
											label={ optIdx === 0 ? __( 'Value', 'section-collection' ) : undefined }
											placeholder={ __( 'numeric', 'section-collection' ) }
											type="number"
											value={ opt.value }
											onChange={ ( val ) => {
												const updated = produce( inputs, ( draft ) => {
													draft[ idx ].options[ optIdx ].value = Number( val );
												} );
												setAttributes( { inputs: updated } );
											} }
										/>
										<Button
											isDestructive
											variant="tertiary"
											onClick={ () => {
												const updated = produce( inputs, ( draft ) => {
													draft[ idx ].options.splice( optIdx, 1 );
												} );
												setAttributes( { inputs: updated } );
											} }
											aria-label={ __( 'Remove option', 'section-collection' ) }
										>
											✕
										</Button>
									</div>
								) ) }
								<Button
									variant="secondary"
									style={ { marginTop: '8px' } }
									onClick={ () => {
										const updated = produce( inputs, ( draft ) => {
											if ( ! draft[ idx ].options ) draft[ idx ].options = [];
											draft[ idx ].options.push( { label: __( 'Option', 'section-collection' ), value: 0 } );
										} );
										setAttributes( { inputs: updated } );
									} }
								>
									{ __( '+ Add Option', 'section-collection' ) }
								</Button>
								<InputControl
									className="mt10"
									label={ __( 'Default Value', 'section-collection' ) }
									type="number"
									value={ inp.defaultValue }
									onChange={ ( val ) => updateInput( idx, 'defaultValue', Number( val ) ) }
								/>
							</>
						) }

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Unit', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Unit Label (e.g. $, hrs, people)', 'section-collection' ) }
							placeholder={ __( 'people', 'section-collection' ) }
							value={ inp.unit }
							onChange={ ( val ) => updateInput( idx, 'unit', val ) }
						/>
						<SelectControl
							className="mt5"
							label={ __( 'Unit Position', 'section-collection' ) }
							value={ inp.unitPosition || 'suffix' }
							options={ unitPositionOptions }
							onChange={ ( val ) => updateInput( idx, 'unitPosition', val ) }
						/>

						{ isWizard && (
							<SelectControl
								className="mt10"
								label={ __( 'Wizard Step', 'section-collection' ) }
								value={ inp.wizardStep || 1 }
								options={ wizardStepOptions }
								onChange={ ( val ) => updateInput( idx, 'wizardStep', Number( val ) ) }
							/>
						) }

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeInput( idx ) }
							style={ { width: '100%' } }
						>
							{ __( 'Remove Input', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					variant="primary"
					onClick={ addInput }
					style={ { width: '100%', marginTop: '8px' } }
				>
					{ __( '+ Add Input', 'section-collection' ) }
				</Button>

				<div className="mt10">
					<ToggleControl
						label={ __( 'Show Helper Text', 'section-collection' ) }
						checked={ elements?.isHelperText !== false }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isHelperText' ) } )
						}
					/>
					<ToggleControl
						className="mt5"
						label={ __( 'Show Unit Labels', 'section-collection' ) }
						checked={ elements?.isUnitLabel !== false }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isUnitLabel' ) } )
						}
					/>
				</div>
			</PanelBody>

			{ /* Outputs Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Calculator Outputs', 'section-collection' ) }
				initialOpen={ false }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '12px' } }>
					{ __( 'Define computed output metrics. Formulas use input IDs as variable names (e.g. team_size * hourly_rate * 52).', 'section-collection' ) }
				</p>

				{ outputs.map( ( out, idx ) => {
					const validation = out.formula ? validateFormula( out.formula, knownInputIds ) : { valid: true, unknownVars: [] };

					return (
						<PanelBody
							key={ out.id || idx }
							className="bPlPanelBody"
							title={ out.label || `${ __( 'Output', 'section-collection' ) } ${ idx + 1 }` }
							initialOpen={ false }
						>
							<InputControl
								label={ __( 'Label', 'section-collection' ) }
								placeholder={ __( 'Annual Savings', 'section-collection' ) }
								value={ out.label }
								onChange={ ( val ) => updateOutput( idx, 'label', val ) }
							/>
							<InputControl
								className="mt5"
								label={ __( 'Description (optional)', 'section-collection' ) }
								placeholder={ __( 'vs. doing it manually', 'section-collection' ) }
								value={ out.description }
								onChange={ ( val ) => updateOutput( idx, 'description', val ) }
							/>

							<TextareaControl
								className="mt10"
								label={ __( 'Formula', 'section-collection' ) }
								placeholder={ __( 'team_size * hourly_rate * hours_saved * 52', 'section-collection' ) }
								value={ out.formula }
								onChange={ ( val ) => updateOutput( idx, 'formula', val ) }
								rows={ 2 }
								help={ __( 'Use input IDs as variables. Supports + - * / % and parentheses.', 'section-collection' ) }
							/>
							{ out.formula && ! validation.valid && (
								<Notice status="warning" isDismissible={ false }>
									{ __( 'Unknown variables in formula: ', 'section-collection' ) }
									<strong>{ validation.unknownVars.join( ', ' ) }</strong>
									{ '. ' }
									{ __( 'Known input IDs: ', 'section-collection' ) }
									<strong>{ knownInputIds.join( ', ' ) || __( '(none defined yet)', 'section-collection' ) }</strong>
								</Notice>
							) }
							{ out.formula && validation.valid && out.formula.trim().length > 0 && (
								<p style={ { fontSize: '11px', color: '#10b981', marginTop: '4px' } }>
									✓ { __( 'Formula is valid', 'section-collection' ) }
								</p>
							) }

							<SelectControl
								className="mt10"
								label={ __( 'Format', 'section-collection' ) }
								value={ out.format || 'number' }
								options={ outputFormatOptions }
								onChange={ ( val ) => updateOutput( idx, 'format', val ) }
							/>

							{ out.format === 'currency' && (
								<>
									<InputControl
										className="mt5"
										label={ __( 'Currency Symbol', 'section-collection' ) }
										placeholder={ __( '$', 'section-collection' ) }
										value={ out.currencySymbol }
										onChange={ ( val ) => updateOutput( idx, 'currencySymbol', val ) }
									/>
									<SelectControl
										className="mt5"
										label={ __( 'Symbol Position', 'section-collection' ) }
										value={ out.currencyPosition || 'prefix' }
										options={ currencyPositionOptions }
										onChange={ ( val ) => updateOutput( idx, 'currencyPosition', val ) }
									/>
								</>
							) }

							<InputControl
								className="mt5"
								label={ __( 'Decimal Places', 'section-collection' ) }
								type="number"
								value={ out.decimals ?? 0 }
								onChange={ ( val ) => updateOutput( idx, 'decimals', Number( val ) ) }
							/>

							<SelectControl
								className="mt10"
								label={ __( 'Display Emphasis', 'section-collection' ) }
								value={ out.emphasis || 'normal' }
								options={ outputEmphasisOptions }
								onChange={ ( val ) => updateOutput( idx, 'emphasis', val ) }
							/>

							<Button
								className="mt10"
								isDestructive
								variant="secondary"
								onClick={ () => removeOutput( idx ) }
								style={ { width: '100%' } }
							>
								{ __( 'Remove Output', 'section-collection' ) }
							</Button>
						</PanelBody>
					);
				} ) }

				<Button
					variant="primary"
					onClick={ addOutput }
					style={ { width: '100%', marginTop: '8px' } }
				>
					{ __( '+ Add Output', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* CTA */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Post-Result CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Primary Button', 'section-collection' ) }
					checked={ elements?.isBtnOne !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBtnOne' ) } )
					}
				/>
				{ elements?.isBtnOne !== false && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'Primary Button Label', 'section-collection' ) }
							placeholder={ __( 'Start Free Trial', 'section-collection' ) }
							value={ content?.btnOneLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnOneLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Primary Button URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ content?.btnOneUrl }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnOneUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ content?.btnOneNewTab }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnOneNewTab' ) } )
							}
						/>
					</>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Secondary Button', 'section-collection' ) }
					checked={ elements?.isBtnTwo !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBtnTwo' ) } )
					}
				/>
				{ elements?.isBtnTwo !== false && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'Secondary Button Label', 'section-collection' ) }
							placeholder={ __( 'Book a Demo', 'section-collection' ) }
							value={ content?.btnTwoLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnTwoLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Secondary Button URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ content?.btnTwoUrl }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnTwoUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ content?.btnTwoNewTab }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnTwoNewTab' ) } )
							}
						/>
					</>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Disclaimer Text', 'section-collection' ) }
					checked={ elements?.isDisclaimer !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDisclaimer' ) } )
					}
				/>
				{ elements?.isDisclaimer !== false && (
					<InputControl
						className="mt5"
						label={ __( 'Disclaimer Text', 'section-collection' ) }
						placeholder={ __( 'Estimates are illustrative. Actual results may vary.', 'section-collection' ) }
						value={ content?.disclaimerText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'disclaimerText' ) } )
						}
					/>
				) }

				{ theme === 'style-5' && (
					<>
						<ToggleControl
							className="mt10"
							label={ __( 'Show Trust Strip Text', 'section-collection' ) }
							checked={ elements?.isTrustText }
							onChange={ ( val ) =>
								setAttributes( { elements: updateData( elements, val, 'isTrustText' ) } )
							}
						/>
						{ elements?.isTrustText && (
							<InputControl
								className="mt5"
								label={ __( 'Trust Strip Text', 'section-collection' ) }
								placeholder={ __( 'Join 4,200+ teams saving an average of $38k/year', 'section-collection' ) }
								value={ content?.trustText }
								onChange={ ( val ) =>
									setAttributes( { content: updateData( content, val, 'trustText' ) } )
								}
							/>
						) }
					</>
				) }
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<InputControl
					label={ __( 'Container Max Width', 'section-collection' ) }
					placeholder={ __( '1100px', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
					}
				/>

				{ theme === 'style-1' && (
					<ToggleControl
						className="mt10"
						label={ __( 'Sticky Results Panel', 'section-collection' ) }
						checked={ layout?.resultsSticky }
						onChange={ ( val ) =>
							setAttributes( { layout: updateData( layout, val, 'resultsSticky' ) } )
						}
					/>
				) }

				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Section Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ wrapper?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { wrapper: updateData( wrapper, values, 'padding', device ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default General;
