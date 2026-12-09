import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	__experimentalUnitControl as UnitControl,
	TabPanel,
	SelectControl,
	Flex,
} from '@wordpress/components';

import {
	Typography,
	ColorControl,
	ColorsControl,
	Background,
	ShadowControl,
	BoxControl,
	Device,
	Label,
} from '../../../../../../../bpl-tools/Components';
import { borderStyles } from '../../../../../../../bpl-tools/utils/options';
import { updateData } from '../../../../utils/functions';
import { normalHoverTabs } from '../../../../utils/options';

const BorderControl = ( { label, value, onChange } ) => {
	const border = value || {};
	return (
		<div className="mt10">
			{ label && <Label>{ label }</Label> }
			<UnitControl
				className="mt10"
				label={ __( 'Width', 'section-collection' ) }
				value={ border.width || '0px' }
				onChange={ ( v ) => onChange( { ...border, width: v } ) }
			/>
			<SelectControl
				className="mt10"
				label={ __( 'Style', 'section-collection' ) }
				value={ border.style || 'solid' }
				options={ borderStyles }
				onChange={ ( v ) => onChange( { ...border, style: v } ) }
			/>
			<ColorControl
				className="mt10"
				label={ __( 'Color', 'section-collection' ) }
				value={ border.color || '' }
				onChange={ ( v ) => onChange( { ...border, color: v } ) }
			/>
		</div>
	);
};

const Style = ( { attributes, setAttributes, device } ) => {
	const { section, header, eventBox, datePill, eventStyle, button } =
		attributes;

	const update = ( key, val, ...path ) => {
		setAttributes( {
			[ key ]: updateData( attributes[ key ], val, ...path ),
		} );
	};

	return (
		<>
			{ /* ===== Section ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section', 'section-collection' ) }
				initialOpen={ true }
			>
				<div className="mt10">
					<Background
						label={ __( 'Background', 'section-collection' ) }
						value={ section?.bg }
						onChange={ ( val ) => update( 'section', val, 'bg' ) }
					/>
				</div>
				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Padding', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<div className="mt10">
					<BoxControl
						values={ section?.padding?.[ device ] }
						onChange={ ( v ) =>
							update( 'section', v, 'padding', device )
						}
					/>
				</div>

				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Margin', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<div className="mt10">
					<BoxControl
						values={ section?.margin?.[ device ] }
						onChange={ ( v ) =>
							update( 'section', v, 'margin', device )
						}
					/>
				</div>

				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Max Width', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<UnitControl
					className="mt10"
					value={ section?.maxWidth?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'section', v, 'maxWidth', device )
					}
				/>
			</PanelBody>

			{ /* ===== Header ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Header Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Badge Typography', 'section-collection' ) }
						value={ header?.badgeTypo }
						onChange={ ( val ) =>
							update( 'header', val, 'badgeTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Badge Color', 'section-collection' ) }
					value={ header?.badgeColor || '' }
					onChange={ ( v ) => update( 'header', v, 'badgeColor' ) }
				/>
				<ColorControl
					className="mt10"
					label={ __( 'Badge Background', 'section-collection' ) }
					value={ header?.badgeBg || '' }
					onChange={ ( v ) => update( 'header', v, 'badgeBg' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<div className="mt10">
					<Typography
						label={ __( 'Title Typography', 'section-collection' ) }
						value={ header?.titleTypo }
						onChange={ ( val ) =>
							update( 'header', val, 'titleTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Title Color', 'section-collection' ) }
					value={ header?.titleColor || '' }
					onChange={ ( v ) => update( 'header', v, 'titleColor' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<div className="mt10">
					<Typography
						label={ __(
							'Description Typography',
							'section-collection'
						) }
						value={ header?.descriptionTypo }
						onChange={ ( val ) =>
							update( 'header', val, 'descriptionTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Description Color', 'section-collection' ) }
					value={ header?.descriptionColor || '' }
					onChange={ ( v ) =>
						update( 'header', v, 'descriptionColor' )
					}
				/>

				<hr style={ { margin: '12px 0' } } />
				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Header Margin', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<div className="mt10">
					<BoxControl
						values={ header?.margin?.[ device ] }
						onChange={ ( v ) =>
							update( 'header', v, 'margin', device )
						}
					/>
				</div>

				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Header Max Width', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<UnitControl
					className="mt10"
					value={ header?.maxWidth?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'header', v, 'maxWidth', device )
					}
				/>
			</PanelBody>

			{ /* ===== Event Card ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Event Card', 'section-collection' ) }
				initialOpen={ false }
			>
				<TabPanel className="bPlTabPanel" tabs={ normalHoverTabs }>
					{ ( tab ) => (
						<>
							{ tab.name === 'normal' && (
								<>
									<div className="mt10">
										<Background
											label={ __(
												'Background',
												'section-collection'
											) }
											value={ eventBox?.bg }
											onChange={ ( val ) =>
												update( 'eventBox', val, 'bg' )
											}
										/>
									</div>
									<BorderControl
										label={ __(
											'Border',
											'section-collection'
										) }
										value={ eventBox?.border }
										onChange={ ( val ) =>
											update( 'eventBox', val, 'border' )
										}
									/>
									<div className="mt10">
										<ShadowControl
											label={ __(
												'Box Shadow',
												'section-collection'
											) }
											value={ eventBox?.shadow }
											onChange={ ( val ) =>
												update(
													'eventBox',
													val,
													'shadow'
												)
											}
										/>
									</div>
								</>
							) }
							{ tab.name === 'hover' && (
								<>
									<div className="mt10">
										<Background
											label={ __(
												'Hover Background',
												'section-collection'
											) }
											value={ eventBox?.hoverBg }
											onChange={ ( val ) =>
												update(
													'eventBox',
													val,
													'hoverBg'
												)
											}
											isImage={ false }
										/>
									</div>
									<ColorControl
										className="mt10"
										label={ __(
											'Hover Border Color',
											'section-collection'
										) }
										value={
											eventBox?.hoverBorderColor || ''
										}
										onChange={ ( v ) =>
											update(
												'eventBox',
												v,
												'hoverBorderColor'
											)
										}
									/>
									<div className="mt10">
										<ShadowControl
											label={ __(
												'Hover Box Shadow',
												'section-collection'
											) }
											value={ eventBox?.hoverShadow }
											onChange={ ( val ) =>
												update(
													'eventBox',
													val,
													'hoverShadow'
												)
											}
										/>
									</div>
									<UnitControl
										className="mt10"
										label={ __(
											'Hover Lift (translateY)',
											'section-collection'
										) }
										value={ eventBox?.hoverLift || '-4px' }
										onChange={ ( v ) =>
											update( 'eventBox', v, 'hoverLift' )
										}
									/>
								</>
							) }
						</>
					) }
				</TabPanel>

				<hr style={ { margin: '12px 0' } } />

				<UnitControl
					className="mt10"
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ eventBox?.borderRadius || '0px' }
					onChange={ ( v ) =>
						update( 'eventBox', v, 'borderRadius' )
					}
				/>

				<Flex className="mt10 mb5">
					<Label className="mt0">
						{ __( 'Padding', 'section-collection' ) }
					</Label>
					<Device />
				</Flex>
				<div className="mt10">
					<BoxControl
						values={ eventBox?.padding?.[ device ] }
						onChange={ ( v ) =>
							update( 'eventBox', v, 'padding', device )
						}
					/>
				</div>

				<UnitControl
					className="mt10"
					label={ __( 'Transition Duration', 'section-collection' ) }
					value={ eventBox?.transitionDuration || '0.3s' }
					onChange={ ( v ) =>
						update( 'eventBox', v, 'transitionDuration' )
					}
				/>

				<hr style={ { margin: '12px 0' } } />

				<ColorControl
					className="mt10"
					label={ __( 'Featured Badge Color', 'section-collection' ) }
					value={ eventBox?.featuredBadgeColor || '' }
					onChange={ ( v ) =>
						update( 'eventBox', v, 'featuredBadgeColor' )
					}
				/>
				<ColorControl
					className="mt10"
					label={ __(
						'Featured Badge Background',
						'section-collection'
					) }
					value={ eventBox?.featuredBadgeBg || '' }
					onChange={ ( v ) =>
						update( 'eventBox', v, 'featuredBadgeBg' )
					}
				/>
			</PanelBody>

			{ /* ===== Date Pill ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Date Pill', 'section-collection' ) }
				initialOpen={ false }
			>
				<ColorControl
					className="mt10"
					label={ __( 'Background', 'section-collection' ) }
					value={ datePill?.bg || '' }
					onChange={ ( v ) => update( 'datePill', v, 'bg' ) }
				/>
				<ColorControl
					className="mt10"
					label={ __( 'Text Color', 'section-collection' ) }
					value={ datePill?.color || '' }
					onChange={ ( v ) => update( 'datePill', v, 'color' ) }
				/>
				<UnitControl
					className="mt10"
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ datePill?.borderRadius || '0px' }
					onChange={ ( v ) =>
						update( 'datePill', v, 'borderRadius' )
					}
				/>
				<div className="mt10">
					<BoxControl
						label={ __( 'Padding', 'section-collection' ) }
						values={ datePill?.padding }
						onChange={ ( v ) => update( 'datePill', v, 'padding' ) }
					/>
				</div>

				<hr style={ { margin: '12px 0' } } />

				<div className="mt10">
					<Typography
						label={ __( 'Day Typography', 'section-collection' ) }
						value={ datePill?.dayTypo }
						onChange={ ( val ) =>
							update( 'datePill', val, 'dayTypo' )
						}
					/>
				</div>
				<div className="mt10">
					<Typography
						label={ __( 'Month Typography', 'section-collection' ) }
						value={ datePill?.monthTypo }
						onChange={ ( val ) =>
							update( 'datePill', val, 'monthTypo' )
						}
					/>
				</div>
			</PanelBody>

			{ /* ===== Category Badge ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Category Badge', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Typography', 'section-collection' ) }
						value={ eventStyle?.categoryTypo }
						onChange={ ( val ) =>
							update( 'eventStyle', val, 'categoryTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Color', 'section-collection' ) }
					value={ eventStyle?.categoryColor || '' }
					onChange={ ( v ) =>
						update( 'eventStyle', v, 'categoryColor' )
					}
				/>
				<ColorControl
					className="mt10"
					label={ __( 'Background', 'section-collection' ) }
					value={ eventStyle?.categoryBg || '' }
					onChange={ ( v ) =>
						update( 'eventStyle', v, 'categoryBg' )
					}
				/>
			</PanelBody>

			{ /* ===== Event Title ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Event Title', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Typography', 'section-collection' ) }
						value={ eventStyle?.titleTypo }
						onChange={ ( val ) =>
							update( 'eventStyle', val, 'titleTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Color', 'section-collection' ) }
					value={ eventStyle?.titleColor || '' }
					onChange={ ( v ) =>
						update( 'eventStyle', v, 'titleColor' )
					}
				/>
			</PanelBody>

			{ /* ===== Time + Location ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Time & Location', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Time Typography', 'section-collection' ) }
						value={ eventStyle?.timeTypo }
						onChange={ ( val ) =>
							update( 'eventStyle', val, 'timeTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Time Color', 'section-collection' ) }
					value={ eventStyle?.timeColor || '' }
					onChange={ ( v ) => update( 'eventStyle', v, 'timeColor' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<div className="mt10">
					<Typography
						label={ __(
							'Location Typography',
							'section-collection'
						) }
						value={ eventStyle?.locationTypo }
						onChange={ ( val ) =>
							update( 'eventStyle', val, 'locationTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Location Color', 'section-collection' ) }
					value={ eventStyle?.locationColor || '' }
					onChange={ ( v ) =>
						update( 'eventStyle', v, 'locationColor' )
					}
				/>
			</PanelBody>

			{ /* ===== Description ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Event Description', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Typography', 'section-collection' ) }
						value={ eventStyle?.descriptionTypo }
						onChange={ ( val ) =>
							update( 'eventStyle', val, 'descriptionTypo' )
						}
					/>
				</div>
				<ColorControl
					className="mt10"
					label={ __( 'Color', 'section-collection' ) }
					value={ eventStyle?.descriptionColor || '' }
					onChange={ ( v ) =>
						update( 'eventStyle', v, 'descriptionColor' )
					}
				/>
			</PanelBody>

			{ /* ===== Button Style ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<div className="mt10">
					<Typography
						label={ __( 'Typography', 'section-collection' ) }
						value={ button?.typo }
						onChange={ ( val ) => update( 'button', val, 'typo' ) }
					/>
				</div>

				<TabPanel className="bPlTabPanel" tabs={ normalHoverTabs }>
					{ ( tab ) => (
						<>
							{ tab.name === 'normal' && (
								<>
									<div className="mt10">
										<ColorsControl
											label={ __(
												'Colors',
												'section-collection'
											) }
											value={ button?.colors }
											onChange={ ( val ) =>
												update(
													'button',
													val,
													'colors'
												)
											}
										/>
									</div>
									<BorderControl
										label={ __(
											'Border',
											'section-collection'
										) }
										value={ button?.border }
										onChange={ ( val ) =>
											update( 'button', val, 'border' )
										}
									/>
								</>
							) }
							{ tab.name === 'hover' && (
								<>
									<div className="mt10">
										<ColorsControl
											label={ __(
												'Hover Colors',
												'section-collection'
											) }
											value={ button?.hoverColors }
											onChange={ ( val ) =>
												update(
													'button',
													val,
													'hoverColors'
												)
											}
										/>
									</div>
									<ColorControl
										className="mt10"
										label={ __(
											'Hover Border Color',
											'section-collection'
										) }
										value={ button?.hoverBorderColor || '' }
										onChange={ ( v ) =>
											update(
												'button',
												v,
												'hoverBorderColor'
											)
										}
									/>
								</>
							) }
						</>
					) }
				</TabPanel>

				<hr style={ { margin: '12px 0' } } />

				<UnitControl
					className="mt10"
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ button?.borderRadius || '0px' }
					onChange={ ( v ) => update( 'button', v, 'borderRadius' ) }
				/>
				<div className="mt10">
					<BoxControl
						label={ __( 'Padding', 'section-collection' ) }
						values={ button?.padding }
						onChange={ ( v ) => update( 'button', v, 'padding' ) }
					/>
				</div>
			</PanelBody>
		</>
	);
};

export default Style;
