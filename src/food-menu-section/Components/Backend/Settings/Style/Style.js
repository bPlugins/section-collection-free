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
		sectionHeaderStyle,
		cardStyle,
		nameStyle,
		descriptionStyle,
		priceStyle,
		filterStyle,
		ctaStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-4';

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to filter pills, price text, badges, and CTA buttons.', 'section-collection' ) }
				</p>
				<ColorPalette
					colors={ accentColorOptions }
					value={ accentColor?.color }
					onChange={ ( val ) =>
						setAttributes( { accentColor: updateData( accentColor, val || '#f59e0b', 'color' ) } )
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
						{ __( 'Style 4 (Dark Chalkboard) uses a built-in dark warm preset. Switch to another style to customise the section background.', 'section-collection' ) }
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

			{ /* Section Header Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Section Header Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Title Color', 'section-collection' ) }
						value={ sectionHeaderStyle?.titleColor }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'titleColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Subtitle Color', 'section-collection' ) }
						value={ sectionHeaderStyle?.subtitleColor }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'subtitleColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Badge Background', 'section-collection' ) }
						value={ sectionHeaderStyle?.badgeBg }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'badgeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Badge Text Color', 'section-collection' ) }
						value={ sectionHeaderStyle?.badgeColor }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'badgeColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Title Typography', 'section-collection' ) }
						value={ sectionHeaderStyle?.titleTypo }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'titleTypo' ) } )
						}
					/>
					<Typography
						label={ __( 'Subtitle Typography', 'section-collection' ) }
						value={ sectionHeaderStyle?.subtitleTypo }
						onChange={ ( val ) =>
							setAttributes( { sectionHeaderStyle: updateData( sectionHeaderStyle, val, 'subtitleTypo' ) } )
						}
					/>
				</PanelBody>
			) }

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
				</PanelBody>
			) }

			{ /* Item Name Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Item Name Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Name Color', 'section-collection' ) }
						value={ nameStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { nameStyle: updateData( nameStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Name Typography', 'section-collection' ) }
						value={ nameStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { nameStyle: updateData( nameStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Description Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Description Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ descriptionStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { descriptionStyle: updateData( descriptionStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Description Typography', 'section-collection' ) }
						value={ descriptionStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { descriptionStyle: updateData( descriptionStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Price Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Price Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Price Color', 'section-collection' ) }
						value={ priceStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { priceStyle: updateData( priceStyle, val, 'color' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Old Price Color', 'section-collection' ) }
						value={ cardStyle?.oldPriceColor }
						onChange={ ( val ) =>
							setAttributes( { cardStyle: updateData( cardStyle, val, 'oldPriceColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Price Typography', 'section-collection' ) }
						value={ priceStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { priceStyle: updateData( priceStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Filter Pill Style — only relevant for Style 1 */ }
			{ theme === 'style-1' && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Category Filter Pill Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Active Background', 'section-collection' ) }
						value={ filterStyle?.activeBg }
						onChange={ ( val ) =>
							setAttributes( { filterStyle: updateData( filterStyle, val, 'activeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Active Text Color', 'section-collection' ) }
						value={ filterStyle?.activeColor }
						onChange={ ( val ) =>
							setAttributes( { filterStyle: updateData( filterStyle, val, 'activeColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Background', 'section-collection' ) }
						value={ filterStyle?.inactiveBg }
						onChange={ ( val ) =>
							setAttributes( { filterStyle: updateData( filterStyle, val, 'inactiveBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Text Color', 'section-collection' ) }
						value={ filterStyle?.inactiveColor }
						onChange={ ( val ) =>
							setAttributes( { filterStyle: updateData( filterStyle, val, 'inactiveColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Pill Typography', 'section-collection' ) }
						value={ filterStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { filterStyle: updateData( filterStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* CTA Button Style */ }
			{ elements?.isCta && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'CTA Button Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Primary Button Background', 'section-collection' ) }
						value={ ctaStyle?.btnOneBg }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Primary Button Text Color', 'section-collection' ) }
						value={ ctaStyle?.btnOneColor }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Primary Hover Background', 'section-collection' ) }
						value={ ctaStyle?.btnOneHoverBg }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneHoverBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Secondary Button Text Color', 'section-collection' ) }
						value={ ctaStyle?.btnTwoColor }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnTwoColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Secondary Border Color', 'section-collection' ) }
						value={ ctaStyle?.btnTwoBorder }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnTwoBorder' ) } )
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
		</>
	);
};

export default StylePanel;
