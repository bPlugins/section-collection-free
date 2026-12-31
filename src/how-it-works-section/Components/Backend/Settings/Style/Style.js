import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl } from '@wordpress/components';
import { ColorPalette } from '../../../../../utils/wpComponents';
import {
	Background,
	BoxControl,
	ColorControl,
	Device,
	Label,
	Typography,
} from '../../../../../../../bpl-tools/Components';
import { Flex } from '@wordpress/components';
import { updateData } from '../../../../utils/functions';
import { connectorStyleOptions, stepNumberStyleOptions } from '../../../../utils/options';

const subLabel = ( text ) => (
	<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '18px', marginBottom: '6px', color: '#1e1e1e' } }>
		{ text }
	</p>
);

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		wrapper,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		stepCardStyle,
		stepNumberStyle,
		stepTitleStyle,
		stepDescStyle,
		connectorStyle,
		accentColor,
		ctaStyle,
		ctaSecondaryStyle,
		elements,
	} = attributes;

	const isStyle3 = themeStyle?.theme === 'style-3';
	const isDarkPreset = isStyle3;
	const { isSecondaryBtn } = elements || {};

	const accentColorOptions = [
		{ name: __( 'Indigo',  'section-collection' ), color: '#6366f1' },
		{ name: __( 'Violet',  'section-collection' ), color: '#8b5cf6' },
		{ name: __( 'Blue',    'section-collection' ), color: '#3b82f6' },
		{ name: __( 'Cyan',    'section-collection' ), color: '#06b6d4' },
		{ name: __( 'Emerald', 'section-collection' ), color: '#10b981' },
		{ name: __( 'Amber',   'section-collection' ), color: '#f59e0b' },
		{ name: __( 'Rose',    'section-collection' ), color: '#f43f5e' },
		{ name: __( 'Pink',    'section-collection' ), color: '#ec4899' },
		{ name: __( 'Slate',   'section-collection' ), color: '#64748b' },
	];

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Primary accent applied to step number badges, icons, connectors, and step links.', 'section-collection' ) }
				</p>
				<ColorPalette
					colors={ accentColorOptions }
					value={ accentColor?.color }
					onChange={ ( val ) =>
						setAttributes( { accentColor: updateData( accentColor, val || '#6366f1', 'color' ) } )
					}
					disableCustomColors={ false }
				/>
			</PanelBody>

			{ /* Section Styles — background, title, subtitle, badge */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Styles', 'section-collection' ) }
				initialOpen={ false }
			>
				{ /* Background */ }
				{ isDarkPreset ? (
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: 0 } }>
						{ __( 'Style 3 uses a built-in dark navy preset. Switch to another style to customise the background, title, subtitle, and badge colours.', 'section-collection' ) }
					</p>
				) : (
					<Background
						label={ __( 'Section Background', 'section-collection' ) }
						value={ wrapper?.bg }
						onChange={ ( val ) =>
							setAttributes( { wrapper: updateData( wrapper, val, 'bg' ) } )
						}
					/>
				) }

				{ /* Title */ }
				{ subLabel( __( 'Title', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<ColorControl
						label={ __( 'Title Color', 'section-collection' ) }
						value={ titleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { titleStyle: updateData( titleStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Title Typography', 'section-collection' ) }
					value={ titleStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { titleStyle: updateData( titleStyle, val, 'typo' ) } )
					}
				/>

				{ /* Subtitle */ }
				{ subLabel( __( 'Subtitle', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<ColorControl
						label={ __( 'Subtitle Color', 'section-collection' ) }
						value={ subtitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { subtitleStyle: updateData( subtitleStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Subtitle Typography', 'section-collection' ) }
					value={ subtitleStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { subtitleStyle: updateData( subtitleStyle, val, 'typo' ) } )
					}
				/>

				{ /* Badge */ }
				{ subLabel( __( 'Badge', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<>
						<ColorControl
							label={ __( 'Badge Background', 'section-collection' ) }
							value={ badgeStyle?.backgroundColor }
							onChange={ ( val ) =>
								setAttributes( { badgeStyle: updateData( badgeStyle, val, 'backgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Badge Text Color', 'section-collection' ) }
							value={ badgeStyle?.textColor }
							onChange={ ( val ) =>
								setAttributes( { badgeStyle: updateData( badgeStyle, val, 'textColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Badge Typography', 'section-collection' ) }
					value={ badgeStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { badgeStyle: updateData( badgeStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Card Styles — card, number badge, step title, step desc, connector */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Card Styles', 'section-collection' ) }
				initialOpen={ false }
			>
				{ /* Card */ }
				{ ! isDarkPreset && (
					<>
						<ColorControl
							label={ __( 'Card Background', 'section-collection' ) }
							value={ stepCardStyle?.backgroundColor }
							onChange={ ( val ) =>
								setAttributes( { stepCardStyle: updateData( stepCardStyle, val, 'backgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Card Border Color', 'section-collection' ) }
							value={ stepCardStyle?.borderColor }
							onChange={ ( val ) =>
								setAttributes( { stepCardStyle: updateData( stepCardStyle, val, 'borderColor' ) } )
							}
						/>
						<Flex className="mt10 mb5">
							<Label className="mt0">{ __( 'Card Padding', 'section-collection' ) }</Label>
							<Device />
						</Flex>
						<BoxControl
							values={ stepCardStyle?.padding?.[ device ] }
							onChange={ ( values ) =>
								setAttributes( { stepCardStyle: updateData( stepCardStyle, values, 'padding', device ) } )
							}
						/>
					</>
				) }

				{ /* Step Number Badge */ }
				{ ! isDarkPreset && (
					<>
						{ subLabel( __( 'Step Number Badge', 'section-collection' ) ) }
						<SelectControl
							label={ __( 'Badge Style', 'section-collection' ) }
							value={ stepNumberStyle?.style }
							options={ stepNumberStyleOptions }
							onChange={ ( val ) =>
								setAttributes( { stepNumberStyle: updateData( stepNumberStyle, val, 'style' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Badge Background', 'section-collection' ) }
							value={ stepNumberStyle?.backgroundColor }
							onChange={ ( val ) =>
								setAttributes( { stepNumberStyle: updateData( stepNumberStyle, val, 'backgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Badge Text Color', 'section-collection' ) }
							value={ stepNumberStyle?.color }
							onChange={ ( val ) =>
								setAttributes( { stepNumberStyle: updateData( stepNumberStyle, val, 'color' ) } )
							}
						/>
						<Typography
							label={ __( 'Badge Typography', 'section-collection' ) }
							value={ stepNumberStyle?.typo }
							onChange={ ( val ) =>
								setAttributes( { stepNumberStyle: updateData( stepNumberStyle, val, 'typo' ) } )
							}
						/>
					</>
				) }

				{ /* Step Title */ }
				{ subLabel( __( 'Step Title', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<ColorControl
						label={ __( 'Title Color', 'section-collection' ) }
						value={ stepTitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { stepTitleStyle: updateData( stepTitleStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Step Title Typography', 'section-collection' ) }
					value={ stepTitleStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { stepTitleStyle: updateData( stepTitleStyle, val, 'typo' ) } )
					}
				/>

				{ /* Step Description */ }
				{ subLabel( __( 'Step Description', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ stepDescStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { stepDescStyle: updateData( stepDescStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Description Typography', 'section-collection' ) }
					value={ stepDescStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { stepDescStyle: updateData( stepDescStyle, val, 'typo' ) } )
					}
				/>

				{ /* Connector */ }
				{ subLabel( __( 'Connector', 'section-collection' ) ) }
				{ ! isDarkPreset ? (
					<>
						<SelectControl
							label={ __( 'Connector Style', 'section-collection' ) }
							value={ connectorStyle?.style }
							options={ connectorStyleOptions }
							onChange={ ( val ) =>
								setAttributes( { connectorStyle: updateData( connectorStyle, val, 'style' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Connector Color', 'section-collection' ) }
							value={ connectorStyle?.color }
							onChange={ ( val ) =>
								setAttributes( { connectorStyle: updateData( connectorStyle, val, 'color' ) } )
							}
						/>
					</>
				) : (
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: 0 } }>
						{ __( 'Style 3 uses built-in dark connector dots.', 'section-collection' ) }
					</p>
				) }
			</PanelBody>

			{ /* Button Styles — primary + secondary CTA */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Button Styles', 'section-collection' ) }
				initialOpen={ false }
			>
				{ subLabel( __( 'Primary Button', 'section-collection' ) ) }
				{ ! isDarkPreset && (
					<>
						<ColorControl
							label={ __( 'Button Background', 'section-collection' ) }
							value={ ctaStyle?.backgroundColor }
							onChange={ ( val ) =>
								setAttributes( { ctaStyle: updateData( ctaStyle, val, 'backgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Button Text Color', 'section-collection' ) }
							value={ ctaStyle?.textColor }
							onChange={ ( val ) =>
								setAttributes( { ctaStyle: updateData( ctaStyle, val, 'textColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Hover Background', 'section-collection' ) }
							value={ ctaStyle?.hoverBackgroundColor }
							onChange={ ( val ) =>
								setAttributes( { ctaStyle: updateData( ctaStyle, val, 'hoverBackgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Hover Text Color', 'section-collection' ) }
							value={ ctaStyle?.hoverTextColor }
							onChange={ ( val ) =>
								setAttributes( { ctaStyle: updateData( ctaStyle, val, 'hoverTextColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Button Typography', 'section-collection' ) }
					value={ ctaStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { ctaStyle: updateData( ctaStyle, val, 'typo' ) } )
					}
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Button Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ ctaStyle?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { ctaStyle: updateData( ctaStyle, values, 'padding', device ) } )
					}
				/>

				{ isSecondaryBtn && (
					<>
						{ subLabel( __( 'Secondary Button', 'section-collection' ) ) }
						{ ! isDarkPreset && (
							<>
								<ColorControl
									label={ __( 'Button Background', 'section-collection' ) }
									value={ ctaSecondaryStyle?.backgroundColor }
									onChange={ ( val ) =>
										setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, val, 'backgroundColor' ) } )
									}
								/>
								<ColorControl
									label={ __( 'Button Text Color', 'section-collection' ) }
									value={ ctaSecondaryStyle?.textColor }
									onChange={ ( val ) =>
										setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, val, 'textColor' ) } )
									}
								/>
								<ColorControl
									label={ __( 'Border Color', 'section-collection' ) }
									value={ ctaSecondaryStyle?.borderColor }
									onChange={ ( val ) =>
										setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, val, 'borderColor' ) } )
									}
								/>
								<ColorControl
									label={ __( 'Hover Text Color', 'section-collection' ) }
									value={ ctaSecondaryStyle?.hoverTextColor }
									onChange={ ( val ) =>
										setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, val, 'hoverTextColor' ) } )
									}
								/>
							</>
						) }
						<Typography
							label={ __( 'Button Typography', 'section-collection' ) }
							value={ ctaSecondaryStyle?.typo }
							onChange={ ( val ) =>
								setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, val, 'typo' ) } )
							}
						/>
						<Flex className="mt10 mb5">
							<Label className="mt0">{ __( 'Button Padding', 'section-collection' ) }</Label>
							<Device />
						</Flex>
						<BoxControl
							values={ ctaSecondaryStyle?.padding?.[ device ] }
							onChange={ ( values ) =>
								setAttributes( { ctaSecondaryStyle: updateData( ctaSecondaryStyle, values, 'padding', device ) } )
							}
						/>
					</>
				) }
			</PanelBody>
		</>
	);
};

export default Style;
