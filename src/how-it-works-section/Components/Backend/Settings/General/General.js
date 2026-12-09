import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	__experimentalInputControl as InputControl,
	__experimentalUnitControl as UnitControl,
	TextareaControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, ItemsPanel, Label } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	contentAlignOptions,
} from '../../../../utils/options';
import StepSettings from './StepSettings';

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
		steps = [],
		showConnectors,
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
	} = content || {};

	const { isBadge, isTitle, isSubtitle, isSecondaryBtn } = elements || {};

	const setSteps = ( newSteps ) =>
		setAttributes( { content: updateData( content, newSteps, 'steps' ) } );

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
					value={ themeStyle?.theme }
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
						placeholder={ __( 'How It Works', 'section-collection' ) }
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
						placeholder={ __( 'Get Started in Three Simple Steps', 'section-collection' ) }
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
						placeholder={ __( 'Everything you need to hit the ground running.', 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Step Connector Toggle */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Connectors', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Step Connectors', 'section-collection' ) }
					checked={ showConnectors }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'showConnectors' ) } )
					}
				/>
				<p style={ { fontSize: '12px', color: '#6b7280', marginTop: '6px' } }>
					{ __( 'Connectors are rendered between step cards in Styles 1 and 3. Style 2 and 5 use their own built-in timeline line. Style 4 never shows connectors.', 'section-collection' ) }
				</p>
			</PanelBody>

			{ /* Process Steps Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Process Steps', 'section-collection' ) }
				initialOpen={ false }
			>
				<ItemsPanel
					design="sortable"
					value={ steps }
					onChange={ setSteps }
					newItem={ {
						id:          genId(),
						number:      '01',
						icon:        'star',
						title:       __( 'New Step', 'section-collection' ),
						description: __( 'Describe what happens in this step in one or two clear sentences.', 'section-collection' ),
						image:       { url: '', alt: '' },
						linkUrl:     '',
						linkLabel:   __( 'Learn more', 'section-collection' ),
					} }
					itemLabel={ __( 'Step', 'section-collection' ) }
					ItemSettings={ StepSettings }
					title="title"
				/>
			</PanelBody>

			{ /* Call to Action */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Call to Action', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show CTA Buttons', 'section-collection' ) }
					checked={ showCta }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'showCta' ) } )
					}
				/>

				{ showCta && (
					<>
						{ /* Primary CTA */ }
						<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Primary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Button Text', 'section-collection' ) }
							placeholder={ __( 'Get Started Free', 'section-collection' ) }
							value={ ctaLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Button URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ ctaUrl }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ ctaNewTab }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaNewTab' ) } )
							}
						/>

						{ /* Secondary CTA */ }
						<ToggleControl
							className="mt10"
							label={ __( 'Show Secondary Button', 'section-collection' ) }
							checked={ isSecondaryBtn }
							onChange={ ( val ) =>
								setAttributes( { elements: updateData( elements, val, 'isSecondaryBtn' ) } )
							}
						/>
						{ isSecondaryBtn && (
							<>
								<InputControl
									className="mt5"
									label={ __( 'Secondary Button Text', 'section-collection' ) }
									placeholder={ __( 'See a Demo', 'section-collection' ) }
									value={ ctaSecondaryLabel }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryLabel' ) } )
									}
								/>
								<InputControl
									className="mt5"
									label={ __( 'Secondary Button URL', 'section-collection' ) }
									placeholder={ __( 'https://…', 'section-collection' ) }
									value={ ctaSecondaryUrl }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryUrl' ) } )
									}
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ ctaSecondaryNewTab }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryNewTab' ) } )
									}
								/>
							</>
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
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Section Margin', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ wrapper?.margin?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { wrapper: updateData( wrapper, values, 'margin', device ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default General;
