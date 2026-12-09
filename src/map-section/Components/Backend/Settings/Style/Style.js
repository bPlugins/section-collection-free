import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	__experimentalUnitControl as UnitControl,
	TabPanel,
	SelectControl,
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
		<div style={ { marginBottom: '12px' } }>
			{ label && (
				<div style={ { marginBottom: '6px', fontWeight: 500 } }>
					{ label }
				</div>
			) }
			<UnitControl
				label={ __( 'Width', 'section-collection' ) }
				value={ border.width || '0px' }
				onChange={ ( v ) => onChange( { ...border, width: v } ) }
			/>
			<SelectControl
				label={ __( 'Style', 'section-collection' ) }
				value={ border.style || 'solid' }
				options={ borderStyles }
				onChange={ ( v ) => onChange( { ...border, style: v } ) }
			/>
			<ColorControl
				label={ __( 'Color', 'section-collection' ) }
				value={ border.color || '' }
				onChange={ ( v ) => onChange( { ...border, color: v } ) }
			/>
		</div>
	);
};

const Style = ( { attributes, setAttributes, device } ) => {
	const { section, contentBox, mapBox, header, contactStyle, button } =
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
				<Background
					label={ __( 'Background', 'section-collection' ) }
					value={ section?.bg }
					onChange={ ( val ) => update( 'section', val, 'bg' ) }
				/>

				<PanelRow>
					<Label>{ __( 'Padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ section?.padding?.[ device ] }
					onChange={ ( v ) =>
						update( 'section', v, 'padding', device )
					}
				/>

				<PanelRow>
					<Label>{ __( 'Margin', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ section?.margin?.[ device ] }
					onChange={ ( v ) =>
						update( 'section', v, 'margin', device )
					}
				/>

				<PanelRow>
					<Label>{ __( 'Max Width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ section?.maxWidth?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'section', v, 'maxWidth', device )
					}
				/>
			</PanelBody>

			{ /* ===== Content Box ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Content Box', 'section-collection' ) }
				initialOpen={ false }
			>
				<Background
					label={ __( 'Background', 'section-collection' ) }
					value={ contentBox?.bg }
					onChange={ ( val ) => update( 'contentBox', val, 'bg' ) }
				/>
				<BorderControl
					label={ __( 'Border', 'section-collection' ) }
					value={ contentBox?.border }
					onChange={ ( val ) =>
						update( 'contentBox', val, 'border' )
					}
				/>
				<UnitControl
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ contentBox?.borderRadius || '0px' }
					onChange={ ( v ) =>
						update( 'contentBox', v, 'borderRadius' )
					}
				/>
				<ShadowControl
					label={ __( 'Box Shadow', 'section-collection' ) }
					value={ contentBox?.shadow }
					onChange={ ( val ) =>
						update( 'contentBox', val, 'shadow' )
					}
				/>

				<PanelRow>
					<Label>{ __( 'Padding', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<BoxControl
					values={ contentBox?.padding?.[ device ] }
					onChange={ ( v ) =>
						update( 'contentBox', v, 'padding', device )
					}
				/>
			</PanelBody>

			{ /* ===== Map Box ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Map Box', 'section-collection' ) }
				initialOpen={ false }
			>
				<BorderControl
					label={ __( 'Border', 'section-collection' ) }
					value={ mapBox?.border }
					onChange={ ( val ) => update( 'mapBox', val, 'border' ) }
				/>
				<UnitControl
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ mapBox?.borderRadius || '0px' }
					onChange={ ( v ) => update( 'mapBox', v, 'borderRadius' ) }
				/>
				<ShadowControl
					label={ __( 'Box Shadow', 'section-collection' ) }
					value={ mapBox?.shadow }
					onChange={ ( val ) => update( 'mapBox', val, 'shadow' ) }
				/>
			</PanelBody>

			{ /* ===== Header / Badge / Title / Description ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Header Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<Typography
					label={ __( 'Badge Typography', 'section-collection' ) }
					value={ header?.badgeTypo }
					onChange={ ( val ) => update( 'header', val, 'badgeTypo' ) }
				/>
				<ColorControl
					label={ __( 'Badge Color', 'section-collection' ) }
					value={ header?.badgeColor || '' }
					onChange={ ( v ) => update( 'header', v, 'badgeColor' ) }
				/>
				<ColorControl
					label={ __( 'Badge Background', 'section-collection' ) }
					value={ header?.badgeBg || '' }
					onChange={ ( v ) => update( 'header', v, 'badgeBg' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<Typography
					label={ __( 'Title Typography', 'section-collection' ) }
					value={ header?.titleTypo }
					onChange={ ( val ) => update( 'header', val, 'titleTypo' ) }
				/>
				<ColorControl
					label={ __( 'Title Color', 'section-collection' ) }
					value={ header?.titleColor || '' }
					onChange={ ( v ) => update( 'header', v, 'titleColor' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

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
				<ColorControl
					label={ __( 'Description Color', 'section-collection' ) }
					value={ header?.descriptionColor || '' }
					onChange={ ( v ) =>
						update( 'header', v, 'descriptionColor' )
					}
				/>

				<hr style={ { margin: '12px 0' } } />

				<BoxControl
					label={ __( 'Header Margin', 'section-collection' ) }
					values={ header?.margin }
					onChange={ ( v ) => update( 'header', v, 'margin' ) }
				/>
			</PanelBody>

			{ /* ===== Contacts Style ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Contacts Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<UnitControl
					label={ __( 'Icon Size', 'section-collection' ) }
					value={ contactStyle?.iconSize || '16px' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'iconSize' )
					}
				/>
				<UnitControl
					label={ __( 'Icon Box Size', 'section-collection' ) }
					value={ contactStyle?.iconBoxSize || '40px' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'iconBoxSize' )
					}
				/>
				<UnitControl
					label={ __( 'Icon Box Radius', 'section-collection' ) }
					value={ contactStyle?.iconRadius || '0px' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'iconRadius' )
					}
				/>
				<ColorControl
					label={ __( 'Icon Color', 'section-collection' ) }
					value={ contactStyle?.iconColor || '' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'iconColor' )
					}
				/>
				<ColorControl
					label={ __( 'Icon Background', 'section-collection' ) }
					value={ contactStyle?.iconBg || '' }
					onChange={ ( v ) => update( 'contactStyle', v, 'iconBg' ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<Typography
					label={ __( 'Label Typography', 'section-collection' ) }
					value={ contactStyle?.labelTypo }
					onChange={ ( val ) =>
						update( 'contactStyle', val, 'labelTypo' )
					}
				/>
				<ColorControl
					label={ __( 'Label Color', 'section-collection' ) }
					value={ contactStyle?.labelColor || '' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'labelColor' )
					}
				/>

				<Typography
					label={ __( 'Value Typography', 'section-collection' ) }
					value={ contactStyle?.valueTypo }
					onChange={ ( val ) =>
						update( 'contactStyle', val, 'valueTypo' )
					}
				/>
				<ColorControl
					label={ __( 'Value Color', 'section-collection' ) }
					value={ contactStyle?.valueColor || '' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'valueColor' )
					}
				/>

				<hr style={ { margin: '12px 0' } } />

				<PanelRow>
					<Label>
						{ __( 'Gap Between Items', 'section-collection' ) }
					</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ contactStyle?.itemGap?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'contactStyle', v, 'itemGap', device )
					}
				/>

				<BoxControl
					label={ __( 'Contacts Margin', 'section-collection' ) }
					values={ contactStyle?.margin }
					onChange={ ( v ) => update( 'contactStyle', v, 'margin' ) }
				/>
			</PanelBody>

			{ /* ===== Button Style ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Button Style', 'section-collection' ) }
				initialOpen={ false }
			>
				<Typography
					label={ __( 'Typography', 'section-collection' ) }
					value={ button?.typo }
					onChange={ ( val ) => update( 'button', val, 'typo' ) }
				/>

				<TabPanel className="bPlTabPanel" tabs={ normalHoverTabs }>
					{ ( tab ) => (
						<>
							{ tab.name === 'normal' && (
								<>
									<ColorsControl
										label={ __(
											'Colors',
											'section-collection'
										) }
										value={ button?.colors }
										onChange={ ( val ) =>
											update( 'button', val, 'colors' )
										}
									/>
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
									<ShadowControl
										label={ __(
											'Box Shadow',
											'section-collection'
										) }
										value={ button?.shadow }
										onChange={ ( val ) =>
											update( 'button', val, 'shadow' )
										}
									/>
								</>
							) }
							{ tab.name === 'hover' && (
								<>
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
									<ColorControl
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
									<ShadowControl
										label={ __(
											'Hover Box Shadow',
											'section-collection'
										) }
										value={ button?.hoverShadow }
										onChange={ ( val ) =>
											update(
												'button',
												val,
												'hoverShadow'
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
					label={ __( 'Border Radius', 'section-collection' ) }
					value={ button?.borderRadius || '0px' }
					onChange={ ( v ) => update( 'button', v, 'borderRadius' ) }
				/>
				<BoxControl
					label={ __( 'Padding', 'section-collection' ) }
					values={ button?.padding }
					onChange={ ( v ) => update( 'button', v, 'padding' ) }
				/>
			</PanelBody>
		</>
	);
};

export default Style;
