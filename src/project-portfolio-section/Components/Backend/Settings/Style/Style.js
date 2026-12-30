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
		cardStyle,
		projectTitleStyle,
		metaStyle,
		tagStyle,
		filterPillStyle,
		sectionHeaderStyle,
		ctaStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-3';

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to filter pills, card hover borders, tag chips, and links. Each project can also have its own accent colour.', 'section-collection' ) }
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
						{ __( 'Style 3 (Dark Glassmorphism) uses a built-in dark navy preset. Switch to another style to customise the section background.', 'section-collection' ) }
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

			{ /* Project Title Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Project Title Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Title Color', 'section-collection' ) }
						value={ projectTitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { projectTitleStyle: updateData( projectTitleStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Title Typography', 'section-collection' ) }
						value={ projectTitleStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { projectTitleStyle: updateData( projectTitleStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Meta & Description Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Meta & Description Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Client Name Color', 'section-collection' ) }
						value={ metaStyle?.clientColor }
						onChange={ ( val ) =>
							setAttributes( { metaStyle: updateData( metaStyle, val, 'clientColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Year Color', 'section-collection' ) }
						value={ metaStyle?.yearColor }
						onChange={ ( val ) =>
							setAttributes( { metaStyle: updateData( metaStyle, val, 'yearColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Description Color', 'section-collection' ) }
						value={ metaStyle?.descriptionColor }
						onChange={ ( val ) =>
							setAttributes( { metaStyle: updateData( metaStyle, val, 'descriptionColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Description Typography', 'section-collection' ) }
						value={ metaStyle?.descriptionTypo }
						onChange={ ( val ) =>
							setAttributes( { metaStyle: updateData( metaStyle, val, 'descriptionTypo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Tag Chip Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Tag Chip Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Chip Background', 'section-collection' ) }
						value={ tagStyle?.chipBg }
						onChange={ ( val ) =>
							setAttributes( { tagStyle: updateData( tagStyle, val, 'chipBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Chip Text Color', 'section-collection' ) }
						value={ tagStyle?.chipColor }
						onChange={ ( val ) =>
							setAttributes( { tagStyle: updateData( tagStyle, val, 'chipColor' ) } )
						}
					/>
					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Chip Border Radius', 'section-collection' ) }</Label>
					</Flex>
					<BoxControl
						values={ tagStyle?.chipRadius }
						onChange={ ( values ) =>
							setAttributes( { tagStyle: updateData( tagStyle, values, 'chipRadius' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Filter Pill Style */ }
			{ ! isDark && ( theme === 'style-1' || theme === 'style-2' || theme === 'style-3' ) && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Filter Pill Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Pill Background', 'section-collection' ) }
						value={ filterPillStyle?.bg }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'bg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Pill Text Color', 'section-collection' ) }
						value={ filterPillStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'color' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Active Pill Background', 'section-collection' ) }
						value={ filterPillStyle?.activeBg }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'activeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Active Pill Text Color', 'section-collection' ) }
						value={ filterPillStyle?.activeColor }
						onChange={ ( val ) =>
							setAttributes( { filterPillStyle: updateData( filterPillStyle, val, 'activeColor' ) } )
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
