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
		reviewBadgeStyle,
		counterStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-3';
	const { isReviewBadgeBar, isSocialProofCounter, isCta } = elements || {};

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to stars, verified icons, featured card borders, and the CTA button.', 'section-collection' ) }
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
						label={ __( 'Quote Text Color', 'section-collection' ) }
						value={ cardStyle?.quoteColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'quoteColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Author Name Color', 'section-collection' ) }
						value={ cardStyle?.authorNameColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'authorNameColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Author Role Color', 'section-collection' ) }
						value={ cardStyle?.authorRoleColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'authorRoleColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Star Color', 'section-collection' ) }
						value={ cardStyle?.starColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'starColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Chip Background', 'section-collection' ) }
						value={ cardStyle?.chipBackgroundColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'chipBackgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Chip Text Color', 'section-collection' ) }
						value={ cardStyle?.chipTextColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'chipTextColor' ) } )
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

			{ /* Review Badge Style */ }
			{ isReviewBadgeBar && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Review Badge Bar Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Badge Card Background', 'section-collection' ) }
						value={ reviewBadgeStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Badge Card Border', 'section-collection' ) }
						value={ reviewBadgeStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Platform Name Color', 'section-collection' ) }
						value={ reviewBadgeStyle?.platformColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'platformColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Score Color', 'section-collection' ) }
						value={ reviewBadgeStyle?.scoreColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'scoreColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Review Count Color', 'section-collection' ) }
						value={ reviewBadgeStyle?.countColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'countColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Star Color', 'section-collection' ) }
						value={ reviewBadgeStyle?.starColor }
						onChange={ ( val ) =>
							setAttributes( { reviewBadgeStyle: updateData( reviewBadgeStyle, val, 'starColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Social Proof Counter Style */ }
			{ isSocialProofCounter && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Counter Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Value Color', 'section-collection' ) }
						value={ counterStyle?.valueColor }
						onChange={ ( val ) =>
							setAttributes( { counterStyle: updateData( counterStyle, val, 'valueColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Label Color', 'section-collection' ) }
						value={ counterStyle?.labelColor }
						onChange={ ( val ) =>
							setAttributes( { counterStyle: updateData( counterStyle, val, 'labelColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Separator Color', 'section-collection' ) }
						value={ counterStyle?.separatorColor }
						onChange={ ( val ) =>
							setAttributes( { counterStyle: updateData( counterStyle, val, 'separatorColor' ) } )
						}
					/>
				</PanelBody>
			) }
		</>
	);
};

export default StylePanel;
