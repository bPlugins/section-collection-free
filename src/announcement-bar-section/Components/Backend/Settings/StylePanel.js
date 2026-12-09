import { __ } from '@wordpress/i18n';
import { PanelBody, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import {
	Background,
	BoxControl,
	ColorsControl,
	ColorControl,
	Device,
	Label,
	Typography,
} from '../../../../../../bpl-tools/Components';
import { Flex } from '@wordpress/components';
import { updateData } from '../../../utils/functions';

const StylePanel = ( { attributes, setAttributes, device } ) => {
	const {
		barStyle,
		badgeStyle,
		messageStyle,
		btnStyle,
		countdownStyle,
		dismissStyle,
	} = attributes;

	return (
		<>
			{ /* Bar Background */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Bar Background', 'section-collection' ) }
				initialOpen={ true }
			>
				<Background
					label={ __( 'Background', 'section-collection' ) }
					value={ barStyle?.bg }
					onChange={ ( val ) =>
						setAttributes( { barStyle: updateData( barStyle, val, 'bg' ) } )
					}
				/>
			</PanelBody>

			{ /* Badge Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Badge Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorsControl
					label={ __( 'Badge Colors', 'section-collection' ) }
					value={ badgeStyle?.colors }
					onChange={ ( val ) =>
						setAttributes( { badgeStyle: updateData( badgeStyle, val, 'colors' ) } )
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

			{ /* Message Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Message Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Message Color', 'section-collection' ) }
					value={ messageStyle?.color }
					onChange={ ( val ) =>
						setAttributes( { messageStyle: updateData( messageStyle, val, 'color' ) } )
					}
				/>
				<Typography
					label={ __( 'Message Typography', 'section-collection' ) }
					value={ messageStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { messageStyle: updateData( messageStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Button Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorsControl
					label={ __( 'Button Colors', 'section-collection' ) }
					value={ btnStyle?.colors }
					onChange={ ( val ) =>
						setAttributes( { btnStyle: updateData( btnStyle, val, 'colors' ) } )
					}
				/>
				<ColorsControl
					label={ __( 'Button Hover Colors', 'section-collection' ) }
					value={ btnStyle?.hoverColors }
					onChange={ ( val ) =>
						setAttributes( { btnStyle: updateData( btnStyle, val, 'hoverColors' ) } )
					}
				/>
				<Typography
					label={ __( 'Button Typography', 'section-collection' ) }
					value={ btnStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { btnStyle: updateData( btnStyle, val, 'typo' ) } )
					}
				/>
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Button Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ btnStyle?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { btnStyle: updateData( btnStyle, values, 'padding', device ) } )
					}
				/>
			</PanelBody>

			{ /* Countdown Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Countdown Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Digit Color', 'section-collection' ) }
					value={ countdownStyle?.digitColor }
					onChange={ ( val ) =>
						setAttributes( { countdownStyle: updateData( countdownStyle, val, 'digitColor' ) } )
					}
				/>
				<ColorControl
					label={ __( 'Separator Color', 'section-collection' ) }
					value={ countdownStyle?.separatorColor }
					onChange={ ( val ) =>
						setAttributes( { countdownStyle: updateData( countdownStyle, val, 'separatorColor' ) } )
					}
				/>
				<Typography
					label={ __( 'Countdown Typography', 'section-collection' ) }
					value={ countdownStyle?.typo }
					onChange={ ( val ) =>
						setAttributes( { countdownStyle: updateData( countdownStyle, val, 'typo' ) } )
					}
				/>
			</PanelBody>

			{ /* Dismiss Button Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Dismiss Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					label={ __( 'Dismiss Icon Color', 'section-collection' ) }
					value={ dismissStyle?.color }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'color' ) } )
					}
				/>
				<ColorControl
					label={ __( 'Dismiss Icon Hover Color', 'section-collection' ) }
					value={ dismissStyle?.hoverColor }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'hoverColor' ) } )
					}
				/>
				<UnitControl
					label={ __( 'Dismiss Icon Size', 'section-collection' ) }
					value={ dismissStyle?.size }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'size' ) } )
					}
				/>
				<ColorControl
					label={ __( 'Dismiss Background', 'section-collection' ) }
					value={ dismissStyle?.bg }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'bg' ) } )
					}
				/>
				<ColorControl
					label={ __( 'Dismiss Hover Background', 'section-collection' ) }
					value={ dismissStyle?.hoverBg }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'hoverBg' ) } )
					}
				/>
				<UnitControl
					label={ __( 'Dismiss Button Padding', 'section-collection' ) }
					value={ dismissStyle?.padding }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'padding' ) } )
					}
				/>
				<UnitControl
					label={ __( 'Dismiss Button Radius', 'section-collection' ) }
					value={ dismissStyle?.radius }
					units={ [ { value: 'px', label: 'px' }, { value: '%', label: '%' } ] }
					onChange={ ( val ) =>
						setAttributes( { dismissStyle: updateData( dismissStyle, val, 'radius' ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default StylePanel;
