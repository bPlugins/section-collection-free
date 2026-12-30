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
		inputLabelStyle,
		primaryOutputStyle,
		secondaryOutputStyle,
		outputLabelStyle,
		inputPanelStyle,
		outputPanelStyle,
		sliderStyle,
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
					{ __( 'Applied to sliders, primary output value, CTA buttons, and active states.', 'section-collection' ) }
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
						{ __( 'Style 2 (Dark Glassmorphism) uses a built-in dark navy preset. Switch to another style to customise the section background.', 'section-collection' ) }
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

			{ /* Input Label Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Input Label Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Label Color', 'section-collection' ) }
						value={ inputLabelStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { inputLabelStyle: updateData( inputLabelStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Label Typography', 'section-collection' ) }
						value={ inputLabelStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { inputLabelStyle: updateData( inputLabelStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Primary Output Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Primary (Hero) Output Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Value Color', 'section-collection' ) }
						value={ primaryOutputStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { primaryOutputStyle: updateData( primaryOutputStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Value Typography', 'section-collection' ) }
						value={ primaryOutputStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { primaryOutputStyle: updateData( primaryOutputStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Secondary Output Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Secondary Output Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Value Color', 'section-collection' ) }
						value={ secondaryOutputStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { secondaryOutputStyle: updateData( secondaryOutputStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Value Typography', 'section-collection' ) }
						value={ secondaryOutputStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { secondaryOutputStyle: updateData( secondaryOutputStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Output Label Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Output Label Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Label Color', 'section-collection' ) }
						value={ outputLabelStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { outputLabelStyle: updateData( outputLabelStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Label Typography', 'section-collection' ) }
						value={ outputLabelStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { outputLabelStyle: updateData( outputLabelStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Input Panel Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Input Panel Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Background Color', 'section-collection' ) }
						value={ inputPanelStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { inputPanelStyle: updateData( inputPanelStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Color', 'section-collection' ) }
						value={ inputPanelStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { inputPanelStyle: updateData( inputPanelStyle, val, 'borderColor' ) } )
						}
					/>

					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Padding', 'section-collection' ) }</Label>
						<Device />
					</Flex>
					<BoxControl
						values={ inputPanelStyle?.padding?.[ device ] }
						onChange={ ( values ) =>
							setAttributes( { inputPanelStyle: updateData( inputPanelStyle, values, 'padding', device ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Output Panel Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Output Panel Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Background Color', 'section-collection' ) }
						value={ outputPanelStyle?.backgroundColor }
						onChange={ ( val ) =>
							setAttributes( { outputPanelStyle: updateData( outputPanelStyle, val, 'backgroundColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Color', 'section-collection' ) }
						value={ outputPanelStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { outputPanelStyle: updateData( outputPanelStyle, val, 'borderColor' ) } )
						}
					/>

					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Padding', 'section-collection' ) }</Label>
						<Device />
					</Flex>
					<BoxControl
						values={ outputPanelStyle?.padding?.[ device ] }
						onChange={ ( values ) =>
							setAttributes( { outputPanelStyle: updateData( outputPanelStyle, values, 'padding', device ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Slider Style */ }
			{ ! isDark && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Slider Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Track Color', 'section-collection' ) }
						value={ sliderStyle?.trackColor }
						onChange={ ( val ) =>
							setAttributes( { sliderStyle: updateData( sliderStyle, val, 'trackColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Thumb Color', 'section-collection' ) }
						value={ sliderStyle?.thumbColor }
						onChange={ ( val ) =>
							setAttributes( { sliderStyle: updateData( sliderStyle, val, 'thumbColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Fill Color', 'section-collection' ) }
						value={ sliderStyle?.fillColor }
						onChange={ ( val ) =>
							setAttributes( { sliderStyle: updateData( sliderStyle, val, 'fillColor' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* CTA Button Style */ }
			{ ! isDark && ( elements?.isBtnOne !== false || elements?.isBtnTwo !== false ) && (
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
