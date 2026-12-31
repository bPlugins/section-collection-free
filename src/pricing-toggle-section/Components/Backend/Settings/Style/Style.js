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
		toggleStyle,
		cardStyle,
		highlightedCardStyle,
		planNameStyle,
		priceStyle,
		featureStyle,
		ctaBtnStyle,
		compTableStyle,
		faqStyle,
		elements,
	} = attributes;

	const theme   = themeStyle?.theme || 'style-1';
	const isDark  = theme === 'style-2';
	const isStyle5 = theme === 'style-5';
	const { isComparisonTable, isFaq } = elements || {};

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to the toggle active state, highlighted plan, CTA buttons, and feature icons.', 'section-collection' ) }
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
				{ isDark ? (
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: 0 } }>
						{ __( 'Style 2 uses a built-in dark navy preset. Switch to another style to customise the background.', 'section-collection' ) }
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
				title={ __( 'Badge Style', 'section-collection' ) }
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

			{ /* Toggle Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Toggle Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
					<>
						<ColorControl
							label={ __( 'Track Background (inactive)', 'section-collection' ) }
							value={ toggleStyle?.trackBg }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'trackBg' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Track Background (active)', 'section-collection' ) }
							value={ toggleStyle?.activeTrackBg }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'activeTrackBg' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Thumb Color', 'section-collection' ) }
							value={ toggleStyle?.thumbColor }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'thumbColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Label Color', 'section-collection' ) }
							value={ toggleStyle?.labelColor }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'labelColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Active Label Color', 'section-collection' ) }
							value={ toggleStyle?.activeLabelColor }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'activeLabelColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Savings Badge Background', 'section-collection' ) }
							value={ toggleStyle?.savingsBadgeBg }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'savingsBadgeBg' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Savings Badge Text Color', 'section-collection' ) }
							value={ toggleStyle?.savingsBadgeColor }
							onChange={ ( val ) =>
								setAttributes( { toggleStyle: updateData( toggleStyle, val, 'savingsBadgeColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Toggle Label Typography', 'section-collection' ) }
					value={ toggleStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { toggleStyle: updateData( toggleStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Card Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Plan Card Style', 'section-collection' ) }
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

			{ /* Highlighted Card Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Highlighted Card Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '8px' } }>
						{ __( 'Applied to the plan marked as "Most Popular".', 'section-collection' ) }
					</p>
					<ColorControl
						label={ __( 'Highlighted Card Background', 'section-collection' ) }
						value={ highlightedCardStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { highlightedCardStyle: updateData( highlightedCardStyle, val, 'backgroundColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Plan Name Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Plan Name Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
					<>
						<ColorControl
							label={ __( 'Plan Name Color', 'section-collection' ) }
							value={ planNameStyle?.color }
							onChange={ ( val ) =>
								setAttributes( { planNameStyle: updateData( planNameStyle, val, 'color' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Highlighted Plan Name Color', 'section-collection' ) }
							value={ planNameStyle?.highlightedColor }
							onChange={ ( val ) =>
								setAttributes( { planNameStyle: updateData( planNameStyle, val, 'highlightedColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Plan Name Typography', 'section-collection' ) }
					value={ planNameStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { planNameStyle: updateData( planNameStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Price Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Price Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
					<>
						<ColorControl
							label={ __( 'Price Color', 'section-collection' ) }
							value={ priceStyle?.color }
							onChange={ ( val ) =>
								setAttributes( { priceStyle: updateData( priceStyle, val, 'color' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Highlighted Price Color', 'section-collection' ) }
							value={ priceStyle?.highlightedColor }
							onChange={ ( val ) =>
								setAttributes( { priceStyle: updateData( priceStyle, val, 'highlightedColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Period Color', 'section-collection' ) }
							value={ priceStyle?.periodColor }
							onChange={ ( val ) =>
								setAttributes( { priceStyle: updateData( priceStyle, val, 'periodColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Price Amount Typography', 'section-collection' ) }
					value={ priceStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { priceStyle: updateData( priceStyle, val, 'typo' ) } )
					}
				/>
				<Typography
					label={ __( 'Period Typography', 'section-collection' ) }
					value={ priceStyle?.periodTypo }
					onChange={ ( val ) =>
						setAttributes( { priceStyle: updateData( priceStyle, val, 'periodTypo' ) } )
					}
				/>
			</PanelBody>

			{ /* Feature Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Feature List Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
					<>
						<ColorControl
							label={ __( 'Feature Text Color', 'section-collection' ) }
							value={ featureStyle?.color }
							onChange={ ( val ) =>
								setAttributes( { featureStyle: updateData( featureStyle, val, 'color' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Included Icon Color', 'section-collection' ) }
							value={ featureStyle?.includedIconColor }
							onChange={ ( val ) =>
								setAttributes( { featureStyle: updateData( featureStyle, val, 'includedIconColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Excluded Icon Color', 'section-collection' ) }
							value={ featureStyle?.excludedIconColor }
							onChange={ ( val ) =>
								setAttributes( { featureStyle: updateData( featureStyle, val, 'excludedIconColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Feature Typography', 'section-collection' ) }
					value={ featureStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { featureStyle: updateData( featureStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* CTA Button Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'CTA Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isDark && (
					<>
						<ColorControl
							label={ __( 'Button Background', 'section-collection' ) }
							value={ ctaBtnStyle?.backgroundColor }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'backgroundColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Button Text Color', 'section-collection' ) }
							value={ ctaBtnStyle?.textColor }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'textColor' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Hover Background', 'section-collection' ) }
							value={ ctaBtnStyle?.hoverBg }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'hoverBg' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Highlighted Button Background', 'section-collection' ) }
							value={ ctaBtnStyle?.highlightedBg }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'highlightedBg' ) } )
							}
						/>
						<ColorControl
							label={ __( 'Highlighted Button Text Color', 'section-collection' ) }
							value={ ctaBtnStyle?.highlightedTextColor }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'highlightedTextColor' ) } )
							}
						/>
					</>
				) }
				<Typography
					label={ __( 'Button Typography', 'section-collection' ) }
					value={ ctaBtnStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'typo' ) } )
					}
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Button Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ ctaBtnStyle?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, values, 'padding', device ) } )
					}
				/>
			</PanelBody>

			{ /* Comparison Table Style (Style 5 only) */ }
			{ isStyle5 && isComparisonTable && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Comparison Table Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Header Background', 'section-collection' ) }
						value={ compTableStyle?.headerBg }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'headerBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Header Text Color', 'section-collection' ) }
						value={ compTableStyle?.headerColor }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'headerColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Row Background', 'section-collection' ) }
						value={ compTableStyle?.rowBg }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'rowBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Alternate Row Background', 'section-collection' ) }
						value={ compTableStyle?.rowAltBg }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'rowAltBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Row Text Color', 'section-collection' ) }
						value={ compTableStyle?.rowColor }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'rowColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Color', 'section-collection' ) }
						value={ compTableStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Check Icon Color', 'section-collection' ) }
						value={ compTableStyle?.checkColor }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'checkColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Cross Icon Color', 'section-collection' ) }
						value={ compTableStyle?.crossColor }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'crossColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Table Typography', 'section-collection' ) }
						value={ compTableStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { compTableStyle: updateData( compTableStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* FAQ Style (Style 5 only) */ }
			{ isStyle5 && isFaq && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'FAQ Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'FAQ Section Title Color', 'section-collection' ) }
						value={ faqStyle?.titleColor }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'titleColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Question Color', 'section-collection' ) }
						value={ faqStyle?.questionColor }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'questionColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Answer Color', 'section-collection' ) }
						value={ faqStyle?.answerColor }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'answerColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Color', 'section-collection' ) }
						value={ faqStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Icon Color', 'section-collection' ) }
						value={ faqStyle?.iconColor }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'iconColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Question Typography', 'section-collection' ) }
						value={ faqStyle?.questionTypo }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'questionTypo' ) } )
						}
					/>
					<Typography
						label={ __( 'Answer Typography', 'section-collection' ) }
						value={ faqStyle?.answerTypo }
						onChange={ ( val ) =>
							setAttributes( { faqStyle: updateData( faqStyle, val, 'answerTypo' ) } )
						}
					/>
				</PanelBody>
			) }
		</>
	);
};

export default StylePanel;
