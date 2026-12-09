import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	__experimentalInputControl as InputControl,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, Label } from '../../../../../../bpl-tools/Components';
import { updateData } from '../../../utils/functions';
import { themeStyleOptions, contentAlignOptions } from '../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const { themeStyle, content, elements, layout, barStyle } = attributes;
	const {
		badgeText,
		message,
		btnText,
		btnUrl,
		btnNewTab,
		countdownTarget,
		dismissStorageKey,
	} = content;

	const {
		isBadge,
		isMessage,
		isBtn,
		isDismissBtn,
		isCountdown,
	} = elements;

	return (
		<>
			{ /* Theme Style */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Theme Style', 'section-collection' ) }
				initialOpen={ true }
			>
				<SelectControl
					label={ __( 'Select Style', 'section-collection' ) }
					value={ themeStyle?.theme }
					options={ themeStyleOptions }
					onChange={ ( val ) =>
						setAttributes( { themeStyle: updateData( themeStyle, val, 'theme' ) } )
					}
				/>
			</PanelBody>

			{ /* Bar Content */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Bar Content', 'section-collection' ) }
				initialOpen={ true }
			>
				<ToggleControl
					label={ __( 'Show Badge', 'section-collection' ) }
					checked={ isBadge }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ isBadge && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'NEW', 'section-collection' ) }
						value={ badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Message', 'section-collection' ) }
					checked={ isMessage }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isMessage' ) } )
					}
				/>
				{ isMessage && (
					<InputControl
						className="mt5"
						label={ __( 'Message Text', 'section-collection' ) }
						placeholder={ __( 'We just launched our Pro plan — save 40% this week only.', 'section-collection' ) }
						value={ message }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'message' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show CTA Button', 'section-collection' ) }
					checked={ isBtn }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBtn' ) } )
					}
				/>
				{ isBtn && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'Button Text', 'section-collection' ) }
							placeholder={ __( 'Claim Offer', 'section-collection' ) }
							value={ btnText }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnText' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Button URL', 'section-collection' ) }
							placeholder="https://…"
							value={ btnUrl }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ btnNewTab }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'btnNewTab' ) } )
							}
						/>
					</>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Dismiss Button', 'section-collection' ) }
					checked={ isDismissBtn }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDismissBtn' ) } )
					}
				/>
				{ isDismissBtn && (
					<InputControl
						className="mt5"
						label={ __( 'Session Storage Key (unique per bar)', 'section-collection' ) }
						placeholder="bpsc-ab-dismissed"
						value={ dismissStorageKey }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'dismissStorageKey' ) } )
						}
						help={ __( 'Unique key used to remember dismissal for this session. Change to reset.', 'section-collection' ) }
					/>
				) }
			</PanelBody>

			{ /* Countdown */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Inline Countdown', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Countdown Timer', 'section-collection' ) }
					checked={ isCountdown }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isCountdown' ) } )
					}
				/>
				{ isCountdown && (
					<InputControl
						className="mt5"
						label={ __( 'Target Date & Time (YYYY-MM-DDTHH:MM:SS)', 'section-collection' ) }
						placeholder="2027-01-01T00:00:00"
						value={ countdownTarget }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'countdownTarget' ) } )
						}
						help={ __( 'ISO 8601 format, treated as UTC. Example: 2027-06-15T09:00:00', 'section-collection' ) }
					/>
				) }
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Content Alignment', 'section-collection' ) }
					value={ layout?.contentAlign }
					options={ contentAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'contentAlign' ) } )
					}
				/>

				<UnitControl
					className="mt10"
					label={ __( 'Container Max Width', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
					}
				/>

				<UnitControl
					className="mt10"
					label={ __( 'Gap Between Items', 'section-collection' ) }
					value={ layout?.gap }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'gap' ) } )
					}
				/>

				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Bar Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ barStyle?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { barStyle: updateData( barStyle, values, 'padding', device ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default General;
