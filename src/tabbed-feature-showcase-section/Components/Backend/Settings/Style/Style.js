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
		tabStyle,
		panelTitleStyle,
		panelSubtitleStyle,
		panelBodyStyle,
		bulletStyle,
		panelImageStyle,
		panelLinkStyle,
		ctaStyle,
		elements,
	} = attributes;

	const theme  = themeStyle?.theme || 'style-1';
	const isDark = theme === 'style-2';

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to active tab highlight, bullet icons, badges, and CTA button (light styles).', 'section-collection' ) }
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
						{ __( 'Style 2 uses a built-in dark navy preset. Switch to another style to customise the section background.', 'section-collection' ) }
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

			{ /* Tab Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Tab Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Active Tab Background', 'section-collection' ) }
						value={ tabStyle?.activeBg }
						onChange={ ( val ) =>
							setAttributes( { tabStyle: updateData( tabStyle, val, 'activeBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Active Tab Text Color', 'section-collection' ) }
						value={ tabStyle?.activeColor }
						onChange={ ( val ) =>
							setAttributes( { tabStyle: updateData( tabStyle, val, 'activeColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Tab Background', 'section-collection' ) }
						value={ tabStyle?.inactiveBg }
						onChange={ ( val ) =>
							setAttributes( { tabStyle: updateData( tabStyle, val, 'inactiveBg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Inactive Tab Text Color', 'section-collection' ) }
						value={ tabStyle?.inactiveColor }
						onChange={ ( val ) =>
							setAttributes( { tabStyle: updateData( tabStyle, val, 'inactiveColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Tab Typography', 'section-collection' ) }
						value={ tabStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { tabStyle: updateData( tabStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Panel Title Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Panel Title Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Panel Title Color', 'section-collection' ) }
						value={ panelTitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { panelTitleStyle: updateData( panelTitleStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Panel Title Typography', 'section-collection' ) }
						value={ panelTitleStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { panelTitleStyle: updateData( panelTitleStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Panel Subtitle Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Panel Subtitle Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Panel Subtitle Color', 'section-collection' ) }
						value={ panelSubtitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { panelSubtitleStyle: updateData( panelSubtitleStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Panel Subtitle Typography', 'section-collection' ) }
						value={ panelSubtitleStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { panelSubtitleStyle: updateData( panelSubtitleStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Panel Body Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Panel Body Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Body Text Color', 'section-collection' ) }
						value={ panelBodyStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { panelBodyStyle: updateData( panelBodyStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Body Typography', 'section-collection' ) }
						value={ panelBodyStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { panelBodyStyle: updateData( panelBodyStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Bullet Style */ }
			{ elements?.showBullets !== false && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Bullet Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Bullet Icon Color', 'section-collection' ) }
						value={ bulletStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { bulletStyle: updateData( bulletStyle, val, 'color' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Bullet Text Color', 'section-collection' ) }
						value={ bulletStyle?.textColor }
						onChange={ ( val ) =>
							setAttributes( { bulletStyle: updateData( bulletStyle, val, 'textColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Bullet Typography', 'section-collection' ) }
						value={ bulletStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { bulletStyle: updateData( bulletStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Panel Image Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Panel Image Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<Flex className="mb5">
						<Label className="mt0">{ __( 'Image Border Radius', 'section-collection' ) }</Label>
					</Flex>
					<BoxControl
						values={ panelImageStyle?.borderRadius }
						onChange={ ( values ) =>
							setAttributes( { panelImageStyle: updateData( panelImageStyle, values, 'borderRadius' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Panel Link Style */ }
			{ elements?.showPanelLink && ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Panel Link Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Link Color', 'section-collection' ) }
						value={ panelLinkStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { panelLinkStyle: updateData( panelLinkStyle, val, 'color' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Hover Color', 'section-collection' ) }
						value={ panelLinkStyle?.hoverColor }
						onChange={ ( val ) =>
							setAttributes( { panelLinkStyle: updateData( panelLinkStyle, val, 'hoverColor' ) } )
						}
					/>
					<Typography
						label={ __( 'Link Typography', 'section-collection' ) }
						value={ panelLinkStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { panelLinkStyle: updateData( panelLinkStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* CTA Button Style */ }
			{ elements?.isBottomCta && ! isDark && (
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
