import { __ } from '@wordpress/i18n';
import { PanelBody } from '@wordpress/components';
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
import { accentColorOptions } from '../../../../utils/options';

const StylePanel = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		wrapper,
		accentColor,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		cardStyle,
		ctaStyle,
		statStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-3';
	const { isCta, isStatStrip } = elements || {};

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to badge placeholder backgrounds, featured card borders, and CTA button (light styles). Per-item accent colour overrides this for individual cards.', 'section-collection' ) }
				</p>
				<ColorPalette
					colors={ accentColorOptions }
					value={ accentColor?.color }
					onChange={ ( val ) =>
						setAttributes( { accentColor: updateData( accentColor, val || '#4f46e5', 'color' ) } )
					}
					disableCustomColors={ false }
				/>
			</PanelBody>

			{ /* Section Background */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Background', 'section-collection' ) }
				initialOpen={ false }
			>
				{ isDark ? (
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: 0 } }>
						{ __( 'Style 3 uses a built-in dark navy preset. Switch to another style to customise the background.', 'section-collection' ) }
					</p>
				) : (
					<Background
						label={ __( 'Background', 'section-collection' ) }
						value={ wrapper?.bg }
						onChange={ ( val ) =>
							setAttributes( { wrapper: updateData( wrapper, val, 'bg' ) } )
						}
					/>
				) }
			</PanelBody>

			{ /* Title Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Title Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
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
			</PanelBody>

			{ /* Subtitle Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Subtitle Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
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
			</PanelBody>

			{ /* Badge Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Badge Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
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

			{ /* Card Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Card Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Card Background', 'section-collection' ) }
						value={ cardStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Card Border Color', 'section-collection' ) }
						value={ cardStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Award Name Color', 'section-collection' ) }
						value={ cardStyle?.awardNameColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'awardNameColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Awarding Body Color', 'section-collection' ) }
						value={ cardStyle?.awardBodyColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'awardBodyColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Year Chip Color', 'section-collection' ) }
						value={ cardStyle?.yearColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'yearColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ cardStyle?.descriptionColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'descriptionColor' ) } )
						}
					/>
					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Card Padding', 'section-collection' ) }</Label>
						<Device />
					</Flex>
					<BoxControl
						values={ cardStyle?.padding?.[ device ] }
						onChange={ ( values ) =>
							setAttributes( { cardStyle: updateData( cardStyle, values, 'padding', device ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* CTA Button Style */ }
			{ isCta && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'CTA Button Style', 'section-collection' ) }
					initialOpen={ false }
				>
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
						value={ ctaStyle?.hoverBg }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'hoverBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Hover Text Color', 'section-collection' ) }
						value={ ctaStyle?.hoverColor }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'hoverColor' ) } )
						}
					/>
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
				</PanelBody>
			) }

			{ /* Stat Strip Style */ }
			{ isStatStrip && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Stat Strip Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Value Color', 'section-collection' ) }
						value={ statStyle?.valueColor }
						onChange={ ( val ) =>
							setAttributes( { statStyle: updateData( statStyle, val, 'valueColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Label Color', 'section-collection' ) }
						value={ statStyle?.labelColor }
						onChange={ ( val ) =>
							setAttributes( { statStyle: updateData( statStyle, val, 'labelColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Separator Color', 'section-collection' ) }
						value={ statStyle?.separatorColor }
						onChange={ ( val ) =>
							setAttributes( { statStyle: updateData( statStyle, val, 'separatorColor' ) } )
						}
					/>
				</PanelBody>
			) }
		</>
	);
};

export default StylePanel;
