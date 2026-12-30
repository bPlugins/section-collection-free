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

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		wrapper,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		cardStyle,
		jobTitleStyle,
		jobDescStyle,
		chipStyle,
		applyBtnStyle,
		benefitCardStyle,
		ctaStyle,
		ctaSecondaryStyle,
		filterPillStyle,
		accentColor,
		elements,
	} = attributes;

	const isStyle3 = themeStyle?.theme === 'style-3';
	const { isSecondaryBtn } = elements || {};

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to filter pill active state, highlighted card borders, benefit icons, and the apply button.', 'section-collection' ) }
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

			{ /* Section Background */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Background', 'section-collection' ) }
				initialOpen={ false }
			>
				{ isStyle3 ? (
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
				{ ! isStyle3 && (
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
				{ ! isStyle3 && (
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
				title={ __( 'Badge Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle3 && (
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

			{ /* Job Card Style */ }
			{ ! isStyle3 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Job Card Style', 'section-collection' ) }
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

			{ /* Job Title Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Job Title Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle3 && (
					<ColorControl
						label={ __( 'Job Title Color', 'section-collection' ) }
						value={ jobTitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { jobTitleStyle: updateData( jobTitleStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Job Title Typography', 'section-collection' ) }
					value={ jobTitleStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { jobTitleStyle: updateData( jobTitleStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Job Description Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Job Description Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle3 && (
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ jobDescStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { jobDescStyle: updateData( jobDescStyle, val, 'color' ) } )
						}
					/>
				) }
				<Typography
					label={ __( 'Description Typography', 'section-collection' ) }
					value={ jobDescStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { jobDescStyle: updateData( jobDescStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Chip / Tag Style */ }
			{ ! isStyle3 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Chip / Tag Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Department Chip Background', 'section-collection' ) }
						value={ chipStyle?.deptBg }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'deptBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Department Chip Text', 'section-collection' ) }
						value={ chipStyle?.deptColor }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'deptColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Location Chip Background', 'section-collection' ) }
						value={ chipStyle?.locationBg }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'locationBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Location Chip Text', 'section-collection' ) }
						value={ chipStyle?.locationColor }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'locationColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Type Chip Background', 'section-collection' ) }
						value={ chipStyle?.typeBg }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'typeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Type Chip Text', 'section-collection' ) }
						value={ chipStyle?.typeColor }
						onChange={ ( val ) =>
							setAttributes( { chipStyle: updateData( chipStyle, val, 'typeColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Apply Button Style */ }
			{ ! isStyle3 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Apply Button Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Button Background', 'section-collection' ) }
						value={ applyBtnStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Button Text Color', 'section-collection' ) }
						value={ applyBtnStyle?.textColor }
						onChange={ ( val ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, val, 'textColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Hover Background', 'section-collection' ) }
						value={ applyBtnStyle?.hoverBg }
						onChange={ ( val ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, val, 'hoverBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Hover Text Color', 'section-collection' ) }
						value={ applyBtnStyle?.hoverColor }
						onChange={ ( val ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, val, 'hoverColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Button Typography', 'section-collection' ) }
						value={ applyBtnStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, val, 'typo' ) } )
						}
					/>
					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Button Padding', 'section-collection' ) }</Label>
						<Device />
					</Flex>
					<BoxControl
						values={ applyBtnStyle?.padding?.[ device ] }
						onChange={ ( values ) =>
							setAttributes( { applyBtnStyle: updateData( applyBtnStyle, values, 'padding', device ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Benefit Card Style */ }
			{ ! isStyle3 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Benefit Card Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Card Background', 'section-collection' ) }
						value={ benefitCardStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Card Border Color', 'section-collection' ) }
						value={ benefitCardStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Icon Color', 'section-collection' ) }
						value={ benefitCardStyle?.iconColor }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'iconColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Icon Background', 'section-collection' ) }
						value={ benefitCardStyle?.iconBg }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'iconBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Label Color', 'section-collection' ) }
						value={ benefitCardStyle?.labelColor }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'labelColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ benefitCardStyle?.descColor }
						onChange={ ( val ) =>
							setAttributes( { benefitCardStyle: updateData( benefitCardStyle, val, 'descColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Filter Pill Style */ }
			{ ! isStyle3 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Filter Pill Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Active Background', 'section-collection' ) }
						value={ filterPillStyle?.activeBg }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'activeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Active Text Color', 'section-collection' ) }
						value={ filterPillStyle?.activeColor }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'activeColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Background', 'section-collection' ) }
						value={ filterPillStyle?.inactiveBg }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'inactiveBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Text Color', 'section-collection' ) }
						value={ filterPillStyle?.inactiveColor }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'inactiveColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Primary CTA Button Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Primary CTA Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle3 && (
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
			</PanelBody>

			{ /* Secondary CTA Button Style */ }
			{ isSecondaryBtn && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Secondary CTA Button Style', 'section-collection' ) }
					initialOpen={ false }
				>
					{ ! isStyle3 && (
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
				</PanelBody>
			) }
		</>
	);
};

export default Style;
