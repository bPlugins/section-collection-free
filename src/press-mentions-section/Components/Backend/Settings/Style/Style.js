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
		quoteStyle,
		pubNameStyle,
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
					{ __( 'Applied to quotation marks, card hover borders, and CTA button. Each press item can also have its own accent colour.', 'section-collection' ) }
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

			{ /* Quote Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Quote Text Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Quote Text Color', 'section-collection' ) }
						value={ quoteStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { quoteStyle: updateData( quoteStyle, val, 'color' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Quotation Mark Color', 'section-collection' ) }
						value={ quoteStyle?.markColor }
						onChange={ ( val ) =>
							setAttributes( { quoteStyle: updateData( quoteStyle, val, 'markColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Quote Typography', 'section-collection' ) }
						value={ quoteStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { quoteStyle: updateData( quoteStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Publication Name Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Publication Name Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Publication Name Color', 'section-collection' ) }
						value={ pubNameStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { pubNameStyle: updateData( pubNameStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Publication Name Typography', 'section-collection' ) }
						value={ pubNameStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { pubNameStyle: updateData( pubNameStyle, val, 'typo' ) } )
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
						label={ __( 'Button Background', 'section-collection' ) }
						value={ ctaStyle?.btnOneBg }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Button Text Color', 'section-collection' ) }
						value={ ctaStyle?.btnOneColor }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Button Hover Background', 'section-collection' ) }
						value={ ctaStyle?.btnOneHoverBg }
						onChange={ ( val ) =>
							setAttributes( { ctaStyle: updateData( ctaStyle, val, 'btnOneHoverBg' ) } )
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
