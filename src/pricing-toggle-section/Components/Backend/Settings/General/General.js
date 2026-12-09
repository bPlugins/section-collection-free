import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	Button,
	TextareaControl,
	__experimentalInputControl as InputControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, Label } from '../../../../../../../bpl-tools/Components';
import { produce } from 'immer';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	contentAlignOptions,
	defaultBillingOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
	} = attributes;

	const {
		badgeText,
		title,
		subtitle,
		defaultBilling,
		toggleLabelMonthly,
		toggleLabelAnnual,
		annualSavingsBadge,
		plans = [],
		comparisonTable,
		faqItems = [],
		faqTitle,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isToggle,
		isSavingsBadge,
		isComparisonTable,
		isFaq,
	} = elements || {};

	const theme = themeStyle?.theme || 'style-1';
	const isStyle5 = theme === 'style-5';

	// ── Plan repeater helpers ──
	const updatePlan = ( idx, key, value ) => {
		const updated = produce( plans, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { content: updateData( content, updated, 'plans' ) } );
	};

	const updatePlanFeature = ( planIdx, featIdx, key, value ) => {
		const updated = produce( plans, draft => {
			draft[ planIdx ].features[ featIdx ][ key ] = value;
		} );
		setAttributes( { content: updateData( content, updated, 'plans' ) } );
	};

	const addPlan = () => {
		setAttributes( {
			content: updateData( content, [
				...plans,
				{
					id:            genId( 'plan' ),
					name:          __( 'New Plan', 'section-collection' ),
					description:   __( 'Plan description', 'section-collection' ),
					priceMonthly:  '0',
					priceAnnual:   '0',
					currency:      '$',
					periodMonthly: __( '/month', 'section-collection' ),
					periodAnnual:  __( '/month, billed annually', 'section-collection' ),
					highlighted:   false,
					highlightLabel: __( 'MOST POPULAR', 'section-collection' ),
					ctaLabel:      __( 'Get Started', 'section-collection' ),
					ctaUrl:        '#',
					ctaNewTab:     false,
					features:      [
						{ text: __( 'Feature 1', 'section-collection' ), included: true },
					],
				},
			], 'plans' ),
		} );
	};

	const removePlan = ( idx ) => {
		setAttributes( {
			content: updateData( content, plans.filter( ( _, i ) => i !== idx ), 'plans' ),
		} );
	};

	const addFeature = ( planIdx ) => {
		const updated = produce( plans, draft => {
			draft[ planIdx ].features.push( {
				text:     __( 'New feature', 'section-collection' ),
				included: true,
			} );
		} );
		setAttributes( { content: updateData( content, updated, 'plans' ) } );
	};

	const removeFeature = ( planIdx, featIdx ) => {
		const updated = produce( plans, draft => {
			draft[ planIdx ].features.splice( featIdx, 1 );
		} );
		setAttributes( { content: updateData( content, updated, 'plans' ) } );
	};

	// ── Comparison table row helpers ──
	const compRows = comparisonTable?.rows || [];

	const updateCompRow = ( idx, key, value ) => {
		const updated = produce( compRows, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( {
			content: updateData( content, { ...comparisonTable, rows: updated }, 'comparisonTable' ),
		} );
	};

	const updateCompRowValue = ( rowIdx, colIdx, value ) => {
		const updated = produce( compRows, draft => {
			if ( ! draft[ rowIdx ].values ) draft[ rowIdx ].values = [];
			draft[ rowIdx ].values[ colIdx ] = value;
		} );
		setAttributes( {
			content: updateData( content, { ...comparisonTable, rows: updated }, 'comparisonTable' ),
		} );
	};

	const addCompRow = () => {
		setAttributes( {
			content: updateData( content, {
				...comparisonTable,
				rows: [
					...compRows,
					{ id: genId( 'row' ), feature: __( 'New feature', 'section-collection' ), values: plans.map( () => '-' ) },
				],
			}, 'comparisonTable' ),
		} );
	};

	const removeCompRow = ( idx ) => {
		setAttributes( {
			content: updateData( content, {
				...comparisonTable,
				rows: compRows.filter( ( _, i ) => i !== idx ),
			}, 'comparisonTable' ),
		} );
	};

	// ── FAQ helpers ──
	const updateFaq = ( idx, key, value ) => {
		const updated = produce( faqItems, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { content: updateData( content, updated, 'faqItems' ) } );
	};

	const addFaq = () => {
		setAttributes( {
			content: updateData( content, [
				...faqItems,
				{
					id:       genId( 'faq' ),
					question: __( 'New question?', 'section-collection' ),
					answer:   __( 'Your answer goes here.', 'section-collection' ),
				},
			], 'faqItems' ),
		} );
	};

	const removeFaq = ( idx ) => {
		setAttributes( {
			content: updateData( content, faqItems.filter( ( _, i ) => i !== idx ), 'faqItems' ),
		} );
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
				<ToggleControl
					label={ __( 'Show Badge', 'section-collection' ) }
					checked={ isBadge }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ isBadge && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'Pricing', 'section-collection' ) }
						value={ badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ isTitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ isTitle && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'Simple, Transparent Pricing', 'section-collection' ) }
						value={ title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ isSubtitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ isSubtitle && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'Choose the plan that works for your team.', 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Billing Toggle */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Billing Toggle', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Toggle', 'section-collection' ) }
					checked={ isToggle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isToggle' ) } )
					}
				/>

				{ isToggle && (
					<>
						<SelectControl
							className="mt10"
							label={ __( 'Default Billing Period', 'section-collection' ) }
							value={ defaultBilling }
							options={ defaultBillingOptions }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'defaultBilling' ) } )
							}
						/>
						<InputControl
							className="mt10"
							label={ __( 'Monthly Label', 'section-collection' ) }
							placeholder={ __( 'Monthly', 'section-collection' ) }
							value={ toggleLabelMonthly }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'toggleLabelMonthly' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Annual Label', 'section-collection' ) }
							placeholder={ __( 'Annual', 'section-collection' ) }
							value={ toggleLabelAnnual }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'toggleLabelAnnual' ) } )
							}
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Show Savings Badge', 'section-collection' ) }
							checked={ isSavingsBadge }
							onChange={ ( val ) =>
								setAttributes( { elements: updateData( elements, val, 'isSavingsBadge' ) } )
							}
						/>
						{ isSavingsBadge && (
							<InputControl
								className="mt5"
								label={ __( 'Savings Badge Text', 'section-collection' ) }
								placeholder={ __( 'Save 20%', 'section-collection' ) }
								value={ annualSavingsBadge }
								onChange={ ( val ) =>
									setAttributes( { content: updateData( content, val, 'annualSavingsBadge' ) } )
								}
							/>
						) }
					</>
				) }
			</PanelBody>

			{ /* Plans Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Pricing Plans', 'section-collection' ) }
				initialOpen={ false }
			>
				{ plans.map( ( plan, idx ) => (
					<PanelBody
						key={ plan.id || idx }
						className="bPlPanelBody"
						title={ plan.name || `${ __( 'Plan', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<InputControl
							label={ __( 'Plan Name', 'section-collection' ) }
							placeholder={ __( 'Pro', 'section-collection' ) }
							value={ plan.name }
							onChange={ ( val ) => updatePlan( idx, 'name', val ) }
						/>
						<TextareaControl
							className="mt5"
							label={ __( 'Plan Description', 'section-collection' ) }
							placeholder={ __( 'For growing teams', 'section-collection' ) }
							value={ plan.description }
							onChange={ ( val ) => updatePlan( idx, 'description', val ) }
							rows={ 2 }
						/>
						<InputControl
							className="mt10"
							label={ __( 'Currency Symbol', 'section-collection' ) }
							placeholder={ __( '$', 'section-collection' ) }
							value={ plan.currency }
							onChange={ ( val ) => updatePlan( idx, 'currency', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Monthly Price', 'section-collection' ) }
							placeholder={ __( '29', 'section-collection' ) }
							value={ plan.priceMonthly }
							onChange={ ( val ) => updatePlan( idx, 'priceMonthly', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Annual Price', 'section-collection' ) }
							placeholder={ __( '23', 'section-collection' ) }
							value={ plan.priceAnnual }
							onChange={ ( val ) => updatePlan( idx, 'priceAnnual', val ) }
						/>
						<InputControl
							className="mt10"
							label={ __( 'Monthly Period Label', 'section-collection' ) }
							placeholder={ __( '/month', 'section-collection' ) }
							value={ plan.periodMonthly }
							onChange={ ( val ) => updatePlan( idx, 'periodMonthly', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Annual Period Label', 'section-collection' ) }
							placeholder={ __( '/month, billed annually', 'section-collection' ) }
							value={ plan.periodAnnual }
							onChange={ ( val ) => updatePlan( idx, 'periodAnnual', val ) }
						/>

						<ToggleControl
							className="mt10"
							label={ __( 'Highlighted (Most Popular)', 'section-collection' ) }
							checked={ plan.highlighted }
							onChange={ ( val ) => updatePlan( idx, 'highlighted', val ) }
						/>
						{ plan.highlighted && (
							<InputControl
								className="mt5"
								label={ __( 'Highlight Badge Label', 'section-collection' ) }
								placeholder={ __( 'Most Popular', 'section-collection' ) }
								value={ plan.highlightLabel }
								onChange={ ( val ) => updatePlan( idx, 'highlightLabel', val ) }
							/>
						) }

						<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'CTA Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Button Label', 'section-collection' ) }
							placeholder={ __( 'Get Started', 'section-collection' ) }
							value={ plan.ctaLabel }
							onChange={ ( val ) => updatePlan( idx, 'ctaLabel', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Button URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ plan.ctaUrl }
							onChange={ ( val ) => updatePlan( idx, 'ctaUrl', val ) }
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ plan.ctaNewTab }
							onChange={ ( val ) => updatePlan( idx, 'ctaNewTab', val ) }
						/>

						{ /* Feature list */ }
						<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Features', 'section-collection' ) }
						</p>
						{ ( plan.features || [] ).map( ( feat, fi ) => (
							<div key={ fi } style={ { display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' } }>
								<InputControl
									placeholder={ __( 'Feature text', 'section-collection' ) }
									value={ feat.text }
									onChange={ ( val ) => updatePlanFeature( idx, fi, 'text', val ) }
									style={ { flex: 1 } }
								/>
								<ToggleControl
									label=""
									checked={ feat.included }
									onChange={ ( val ) => updatePlanFeature( idx, fi, 'included', val ) }
									help={ feat.included ? __( 'Included', 'section-collection' ) : __( 'Excluded', 'section-collection' ) }
								/>
								<Button
									isDestructive
									variant="tertiary"
									onClick={ () => removeFeature( idx, fi ) }
								>
									{ __( '✕', 'section-collection' ) }
								</Button>
							</div>
						) ) }
						<Button
							className="mt5"
							variant="secondary"
							onClick={ () => addFeature( idx ) }
							style={ { width: '100%' } }
						>
							{ __( '+ Add Feature', 'section-collection' ) }
						</Button>

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removePlan( idx ) }
						>
							{ __( 'Remove Plan', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addPlan }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Plan', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Style 5 extras: comparison table */ }
			{ isStyle5 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Feature Comparison Table', 'section-collection' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Show Comparison Table', 'section-collection' ) }
						checked={ isComparisonTable }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isComparisonTable' ) } )
						}
					/>
					{ isComparisonTable && (
						<>
							<ToggleControl
								className="mt5"
								label={ __( 'Enable in output', 'section-collection' ) }
								checked={ comparisonTable?.show }
								onChange={ ( val ) =>
									setAttributes( {
										content: updateData( content, { ...comparisonTable, show: val }, 'comparisonTable' ),
									} )
								}
							/>
							<InputControl
								className="mt5"
								label={ __( 'Table Title', 'section-collection' ) }
								placeholder={ __( 'Full Feature Comparison', 'section-collection' ) }
								value={ comparisonTable?.title }
								onChange={ ( val ) =>
									setAttributes( {
										content: updateData( content, { ...comparisonTable, title: val }, 'comparisonTable' ),
									} )
								}
							/>

							{ compRows.map( ( row, idx ) => (
								<PanelBody
									key={ row.id || idx }
									className="bPlPanelBody"
									title={ row.feature || `${ __( 'Row', 'section-collection' ) } ${ idx + 1 }` }
									initialOpen={ false }
								>
									<InputControl
										label={ __( 'Feature Label', 'section-collection' ) }
										placeholder={ __( 'Projects', 'section-collection' ) }
										value={ row.feature }
										onChange={ ( val ) => updateCompRow( idx, 'feature', val ) }
									/>
									{ plans.map( ( plan, pi ) => (
										<InputControl
											key={ pi }
											className="mt5"
											label={ plan.name || `${ __( 'Plan', 'section-collection' ) } ${ pi + 1 }` }
											placeholder={ __( 'true / false / text value', 'section-collection' ) }
											value={ row.values?.[ pi ] || '' }
											onChange={ ( val ) => updateCompRowValue( idx, pi, val ) }
										/>
									) ) }
									<Button
										className="mt5"
										isDestructive
										variant="secondary"
										onClick={ () => removeCompRow( idx ) }
									>
										{ __( 'Remove Row', 'section-collection' ) }
									</Button>
								</PanelBody>
							) ) }
							<Button
								className="mt10"
								variant="secondary"
								onClick={ addCompRow }
								style={ { width: '100%' } }
							>
								{ __( '+ Add Row', 'section-collection' ) }
							</Button>
						</>
					) }
				</PanelBody>
			) }

			{ /* Style 5 extras: FAQ */ }
			{ isStyle5 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'FAQ Accordion', 'section-collection' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Show FAQ Section', 'section-collection' ) }
						checked={ isFaq }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isFaq' ) } )
						}
					/>
					{ isFaq && (
						<>
							<InputControl
								className="mt5"
								label={ __( 'FAQ Section Title', 'section-collection' ) }
								placeholder={ __( 'Frequently Asked Questions', 'section-collection' ) }
								value={ faqTitle }
								onChange={ ( val ) =>
									setAttributes( { content: updateData( content, val, 'faqTitle' ) } )
								}
							/>

							{ faqItems.map( ( item, idx ) => (
								<PanelBody
									key={ item.id || idx }
									className="bPlPanelBody"
									title={ item.question
										? ( item.question.length > 40 ? item.question.substring( 0, 40 ) + '…' : item.question )
										: `${ __( 'FAQ', 'section-collection' ) } ${ idx + 1 }` }
									initialOpen={ false }
								>
									<InputControl
										label={ __( 'Question', 'section-collection' ) }
										placeholder={ __( 'Can I change my plan later?', 'section-collection' ) }
										value={ item.question }
										onChange={ ( val ) => updateFaq( idx, 'question', val ) }
									/>
									<TextareaControl
										className="mt5"
										label={ __( 'Answer', 'section-collection' ) }
										placeholder={ __( 'Yes, you can upgrade or downgrade at any time.', 'section-collection' ) }
										value={ item.answer }
										onChange={ ( val ) => updateFaq( idx, 'answer', val ) }
										rows={ 3 }
									/>
									<Button
										className="mt5"
										isDestructive
										variant="secondary"
										onClick={ () => removeFaq( idx ) }
									>
										{ __( 'Remove Question', 'section-collection' ) }
									</Button>
								</PanelBody>
							) ) }

							<Button
								className="mt10"
								variant="secondary"
								onClick={ addFaq }
								style={ { width: '100%' } }
							>
								{ __( '+ Add FAQ Item', 'section-collection' ) }
							</Button>
						</>
					) }
				</PanelBody>
			) }

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
					value={ layout?.contentAlign }
					options={ contentAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'contentAlign' ) } )
					}
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Container Max Width', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
					}
				/>
				<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
					{ __( 'Plan Columns', 'section-collection' ) }
				</p>
				<InputControl
					label={ __( 'Desktop', 'section-collection' ) }
					type="number"
					min={ 1 }
					max={ 4 }
					value={ layout?.columns?.desktop }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 3, 'columns', 'desktop' ) } )
					}
				/>
				<InputControl
					className="mt5"
					label={ __( 'Tablet', 'section-collection' ) }
					type="number"
					min={ 1 }
					max={ 3 }
					value={ layout?.columns?.tablet }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 2, 'columns', 'tablet' ) } )
					}
				/>
				<InputControl
					className="mt5"
					label={ __( 'Mobile', 'section-collection' ) }
					type="number"
					min={ 1 }
					max={ 2 }
					value={ layout?.columns?.mobile }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 1, 'columns', 'mobile' ) } )
					}
				/>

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
