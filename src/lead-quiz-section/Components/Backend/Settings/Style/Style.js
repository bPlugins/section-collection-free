import { __ } from '@wordpress/i18n';
import { PanelBody, Flex, TextControl } from '@wordpress/components';
import { ColorPalette } from '../../../../../utils/wpComponents';
import {
	Background,
	BoxControl,
	ColorControl,
	ColorsControl,
	Device,
	Label,
	Typography,
} from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import { accentColorOptions } from '../../../../utils/options';

const Style = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		wrapper,
		titleStyle,
		subtitleStyle,
		badgeStyle,
		questionStyle,
		choiceStyle,
		progressBarStyle,
		resultCardStyle,
		quizPanelStyle,
		ctaBtnStyle,
		retakeBtnStyle,
		accentColor,
		elements,
	} = attributes;

	const isStyle4 = themeStyle?.theme === 'style-4';
	const { isProgressBar, isRetakeButton } = elements || {};

	return (
		<>
			{ /* Accent Colour */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Accent Colour', 'section-collection' ) }
				initialOpen={ true }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '10px' } }>
					{ __( 'Applied to the progress bar, active choice borders, and result icon backgrounds.', 'section-collection' ) }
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
				{ isStyle4 ? (
					<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: 0 } }>
						{ __( 'Style 4 uses a built-in dark preset. Switch to another style to customise the background.', 'section-collection' ) }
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

			{ /* Title & Subtitle Style */ }
			{ ! isStyle4 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Title & Subtitle Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Title Colour', 'section-collection' ) }
						value={ titleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { titleStyle: updateData( titleStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Title Typography', 'section-collection' ) }
						value={ titleStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { titleStyle: updateData( titleStyle, val, 'typo' ) } )
						}
					/>
					<div style={ { marginTop: '16px' } } />
					<ColorControl
						label={ __( 'Subtitle Colour', 'section-collection' ) }
						value={ subtitleStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { subtitleStyle: updateData( subtitleStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Subtitle Typography', 'section-collection' ) }
						value={ subtitleStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { subtitleStyle: updateData( subtitleStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Badge Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Badge Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle4 && (
					<ColorsControl
						label={ __( 'Badge Colours', 'section-collection' ) }
						value={ badgeStyle?.colors }
						onChange={ ( val ) =>
							setAttributes( { badgeStyle: updateData( badgeStyle, val, 'colors' ) } )
						}
					/>
				) }
				<Label>{ __( 'Badge Border Radius', 'section-collection' ) }</Label>
				<BoxControl
					values={ badgeStyle?.borderRadius }
					onChange={ ( val ) =>
						setAttributes( { badgeStyle: updateData( badgeStyle, val, 'borderRadius' ) } )
					}
				/>
				<Typography
					label={ __( 'Badge Typography', 'section-collection' ) }
					value={ badgeStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { badgeStyle: updateData( badgeStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Quiz Panel Style */ }
			{ ! isStyle4 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Quiz Panel Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Panel Background', 'section-collection' ) }
						value={ quizPanelStyle?.bg }
						onChange={ ( val ) =>
							setAttributes( { quizPanelStyle: updateData( quizPanelStyle, val, 'bg' ) } )
						}
					/>
					<TextControl
						label={ __( 'Box Shadow', 'section-collection' ) }
						value={ quizPanelStyle?.shadow }
						onChange={ ( val ) =>
							setAttributes( { quizPanelStyle: updateData( quizPanelStyle, val, 'shadow' ) } )
						}
					/>
					<Label>{ __( 'Border Radius', 'section-collection' ) }</Label>
					<BoxControl
						values={ quizPanelStyle?.borderRadius }
						onChange={ ( val ) =>
							setAttributes( { quizPanelStyle: updateData( quizPanelStyle, val, 'borderRadius' ) } )
						}
					/>
					<Flex className="mt10 mb5">
						<Label className="mt0">{ __( 'Panel Padding', 'section-collection' ) }</Label>
						<Device />
					</Flex>
					<BoxControl
						values={ quizPanelStyle?.padding?.[ device ] }
						onChange={ ( values ) =>
							setAttributes( { quizPanelStyle: updateData( quizPanelStyle, values, 'padding', device ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Question Text Style */ }
			{ ! isStyle4 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Question Text Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Question Colour', 'section-collection' ) }
						value={ questionStyle?.color }
						onChange={ ( val ) =>
							setAttributes( { questionStyle: updateData( questionStyle, val, 'color' ) } )
						}
					/>
					<Typography
						label={ __( 'Question Typography', 'section-collection' ) }
						value={ questionStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { questionStyle: updateData( questionStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Choice Style */ }
			{ ! isStyle4 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Choice Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Background', 'section-collection' ) }
						value={ choiceStyle?.bg }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'bg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Hover Background', 'section-collection' ) }
						value={ choiceStyle?.bgHover }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'bgHover' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Selected Background', 'section-collection' ) }
						value={ choiceStyle?.bgActive }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'bgActive' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Colour', 'section-collection' ) }
						value={ choiceStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Selected Border Colour', 'section-collection' ) }
						value={ choiceStyle?.borderColorActive }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'borderColorActive' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Text Colour', 'section-collection' ) }
						value={ choiceStyle?.textColor }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'textColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Selected Text Colour', 'section-collection' ) }
						value={ choiceStyle?.textColorActive }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'textColorActive' ) } )
						}
					/>
					<Label>{ __( 'Border Radius', 'section-collection' ) }</Label>
					<BoxControl
						values={ choiceStyle?.borderRadius }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'borderRadius' ) } )
						}
					/>
					<Typography
						label={ __( 'Choice Typography', 'section-collection' ) }
						value={ choiceStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { choiceStyle: updateData( choiceStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Progress Bar Style */ }
			{ isProgressBar && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Progress Bar Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Track Colour', 'section-collection' ) }
						value={ progressBarStyle?.trackColor }
						onChange={ ( val ) =>
							setAttributes( { progressBarStyle: updateData( progressBarStyle, val, 'trackColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Fill Colour', 'section-collection' ) }
						value={ progressBarStyle?.fillColor }
						onChange={ ( val ) =>
							setAttributes( { progressBarStyle: updateData( progressBarStyle, val, 'fillColor' ) } )
						}
					/>
					<TextControl
						label={ __( 'Height', 'section-collection' ) }
						value={ progressBarStyle?.height }
						onChange={ ( val ) =>
							setAttributes( { progressBarStyle: updateData( progressBarStyle, val, 'height' ) } )
						}
					/>
					<TextControl
						label={ __( 'Border Radius', 'section-collection' ) }
						value={ progressBarStyle?.borderRadius }
						onChange={ ( val ) =>
							setAttributes( { progressBarStyle: updateData( progressBarStyle, val, 'borderRadius' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* Result Card Style */ }
			{ ! isStyle4 && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Result Card Style', 'section-collection' ) }
					initialOpen={ false }
				>
					<ColorControl
						label={ __( 'Background', 'section-collection' ) }
						value={ resultCardStyle?.bg }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'bg' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Border Colour', 'section-collection' ) }
						value={ resultCardStyle?.borderColor }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'borderColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Heading Colour', 'section-collection' ) }
						value={ resultCardStyle?.headingColor }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'headingColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Description Colour', 'section-collection' ) }
						value={ resultCardStyle?.descColor }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'descColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Icon Colour', 'section-collection' ) }
						value={ resultCardStyle?.iconColor }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'iconColor' ) } )
						}
					/>
					<ColorControl
						label={ __( 'Icon Background', 'section-collection' ) }
						value={ resultCardStyle?.iconBg }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'iconBg' ) } )
						}
					/>
					<Label>{ __( 'Border Radius', 'section-collection' ) }</Label>
					<BoxControl
						values={ resultCardStyle?.borderRadius }
						onChange={ ( val ) =>
							setAttributes( { resultCardStyle: updateData( resultCardStyle, val, 'borderRadius' ) } )
						}
					/>
				</PanelBody>
			) }

			{ /* CTA Button Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'CTA Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle4 && (
					<>
						<ColorsControl
							label={ __( 'Button Colours', 'section-collection' ) }
							value={ ctaBtnStyle?.bgColor?.normal }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'bgColor', 'normal' ) } )
							}
						/>
						<ColorsControl
							label={ __( 'Button Hover Colours', 'section-collection' ) }
							value={ ctaBtnStyle?.bgColor?.hover }
							onChange={ ( val ) =>
								setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'bgColor', 'hover' ) } )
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
				<Label>{ __( 'Button Border Radius', 'section-collection' ) }</Label>
				<BoxControl
					values={ ctaBtnStyle?.borderRadius }
					onChange={ ( val ) =>
						setAttributes( { ctaBtnStyle: updateData( ctaBtnStyle, val, 'borderRadius' ) } )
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

			{ /* Retake Button Style */ }
			{ isRetakeButton && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Retake Button Style', 'section-collection' ) }
					initialOpen={ false }
				>
					{ ! isStyle4 && (
						<>
							<ColorsControl
								label={ __( 'Colours', 'section-collection' ) }
								value={ retakeBtnStyle?.bgColor?.normal }
								onChange={ ( val ) =>
									setAttributes( { retakeBtnStyle: updateData( retakeBtnStyle, val, 'bgColor', 'normal' ) } )
								}
							/>
							<ColorsControl
								label={ __( 'Hover Colours', 'section-collection' ) }
								value={ retakeBtnStyle?.bgColor?.hover }
								onChange={ ( val ) =>
									setAttributes( { retakeBtnStyle: updateData( retakeBtnStyle, val, 'bgColor', 'hover' ) } )
								}
							/>
						</>
					) }
					<Typography
						label={ __( 'Retake Button Typography', 'section-collection' ) }
						value={ retakeBtnStyle?.typo }
						onChange={ ( val ) =>
							setAttributes( { retakeBtnStyle: updateData( retakeBtnStyle, val, 'typo' ) } )
						}
					/>
				</PanelBody>
			) }
		</>
	);
};

export default Style;
