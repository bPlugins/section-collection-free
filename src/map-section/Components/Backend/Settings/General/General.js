import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	PanelRow,
	TextControl,
	TextareaControl,
	SelectControl,
	ToggleControl,
	RangeControl,
	Notice,
	__experimentalUnitControl as UnitControl,
} from '@wordpress/components';

import {
	ItemsPanel,
	IconLibrary,
	Device,
	Label,
} from '../../../../../../../bpl-tools/Components';
import { updateData } from '../../../../utils/functions';
import {
	titleTagOptions,
	tileProviderOptions,
	layoutModeOptions,
	targetOptions,
	iconPositionOptions,
	newContact,
} from '../../../../utils/options';

// ===== Contact item settings (used inside ItemsPanel sortable) =====
// When design='sortable', ItemsPanel wraps each item in its own panel and provides
// duplicate/remove buttons via Sortable.js — so we just return the inner controls.
const ContactSettings = ( { attributes, setAttributes, arrKey, index } ) => {
	const items = attributes?.[ arrKey ] || [];
	const item = items[ index ] || {};

	const update = ( key, val ) => {
		const newItems = items.map( ( it, i ) =>
			i === index ? { ...it, [ key ]: val } : it
		);
		setAttributes( { [ arrKey ]: newItems } );
	};

	return (
		<>
			<IconLibrary
				label={ __( 'Icon', 'section-collection' ) }
				value={ item.icon || '' }
				onChange={ ( v ) => update( 'icon', v ) }
			/>
			<TextControl
				label={ __( 'Label', 'section-collection' ) }
				value={ item.label || '' }
				onChange={ ( v ) => update( 'label', v ) }
			/>
			<TextareaControl
				label={ __( 'Value', 'section-collection' ) }
				value={ item.value || '' }
				onChange={ ( v ) => update( 'value', v ) }
				rows={ 2 }
			/>
		</>
	);
};

const General = ( {
	attributes,
	setAttributes,
	clientId,
	device,
	activeContact,
	setActiveContact,
} ) => {
	const { header, layout, map, marker, button } = attributes;

	const update = ( key, val, ...path ) => {
		setAttributes( {
			[ key ]: updateData( attributes[ key ], val, ...path ),
		} );
	};

	return (
		<>
			{ /* ===== Layout ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ true }
			>
				<SelectControl
					label={ __( 'Layout Mode', 'section-collection' ) }
					value={ layout?.mode || 'side-by-side-right' }
					options={ layoutModeOptions }
					onChange={ ( v ) => update( 'layout', v, 'mode' ) }
				/>

				<PanelRow>
					<Label>
						{ __( 'Content Width', 'section-collection' ) }
					</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.contentWidth?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'layout', v, 'contentWidth', device )
					}
				/>

				<PanelRow>
					<Label>{ __( 'Map Width', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.mapWidth?.[ device ] || '' }
					onChange={ ( v ) =>
						update( 'layout', v, 'mapWidth', device )
					}
				/>

				<PanelRow>
					<Label>{ __( 'Gap Between', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ layout?.gap?.[ device ] || '' }
					onChange={ ( v ) => update( 'layout', v, 'gap', device ) }
				/>
			</PanelBody>

			{ /* ===== Map Location (single marker) ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Map Location', 'section-collection' ) }
				initialOpen={ false }
			>
				<TextControl
					label={ __( 'Latitude (N)', 'section-collection' ) }
					value={ marker?.lat || '' }
					onChange={ ( v ) => update( 'marker', v, 'lat' ) }
					help={ __( 'e.g. 40.7589', 'section-collection' ) }
				/>
				<TextControl
					label={ __( 'Longitude (E)', 'section-collection' ) }
					value={ marker?.lng || '' }
					onChange={ ( v ) => update( 'marker', v, 'lng' ) }
					help={ __( 'e.g. -73.9851', 'section-collection' ) }
				/>
				<TextControl
					label={ __( 'Popup Title', 'section-collection' ) }
					value={ marker?.title || '' }
					onChange={ ( v ) => update( 'marker', v, 'title' ) }
				/>
				<TextareaControl
					label={ __( 'Popup Description', 'section-collection' ) }
					value={ marker?.description || '' }
					onChange={ ( v ) => update( 'marker', v, 'description' ) }
					rows={ 2 }
				/>
				<TextControl
					label={ __( 'Marker Color', 'section-collection' ) }
					value={ marker?.color || '#4f46e5' }
					onChange={ ( v ) => update( 'marker', v, 'color' ) }
					help={ __(
						'Any CSS color (hex/rgb/name).',
						'section-collection'
					) }
				/>
			</PanelBody>

			{ /* ===== Map Settings ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Map Settings', 'section-collection' ) }
				initialOpen={ false }
			>
				<Notice status="info" isDismissible={ false }>
					{ __(
						"Map dragging, scroll-wheel zoom and double-click zoom are disabled inside the editor so they don't fight with the WordPress canvas. They apply on the frontend based on your settings below.",
						'section-collection'
					) }
				</Notice>

				<SelectControl
					label={ __( 'Tile Provider', 'section-collection' ) }
					value={ map?.tileProvider || 'osm' }
					options={ tileProviderOptions }
					onChange={ ( v ) => update( 'map', v, 'tileProvider' ) }
					help={ __(
						'All providers are free and require no API key.',
						'section-collection'
					) }
				/>
				<RangeControl
					label={ __( 'Zoom Level', 'section-collection' ) }
					value={ map?.zoom || 14 }
					onChange={ ( v ) => update( 'map', v, 'zoom' ) }
					min={ 1 }
					max={ 20 }
				/>

				<PanelRow>
					<Label>{ __( 'Map Height', 'section-collection' ) }</Label>
					<Device />
				</PanelRow>
				<UnitControl
					value={ map?.height?.[ device ] || '' }
					onChange={ ( v ) => update( 'map', v, 'height', device ) }
				/>

				<hr style={ { margin: '12px 0' } } />

				<ToggleControl
					label={ __(
						'Enable Scroll-Wheel Zoom (Frontend)',
						'section-collection'
					) }
					checked={ !! map?.scrollWheelZoom }
					onChange={ ( v ) => update( 'map', v, 'scrollWheelZoom' ) }
				/>
				<ToggleControl
					label={ __(
						'Enable Dragging (Frontend)',
						'section-collection'
					) }
					checked={ map?.dragging !== false }
					onChange={ ( v ) => update( 'map', v, 'dragging' ) }
				/>
				<ToggleControl
					label={ __(
						'Enable Double-Click Zoom (Frontend)',
						'section-collection'
					) }
					checked={ map?.doubleClickZoom !== false }
					onChange={ ( v ) => update( 'map', v, 'doubleClickZoom' ) }
				/>
				<ToggleControl
					label={ __(
						'Show Zoom Controls (Frontend)',
						'section-collection'
					) }
					checked={ !! map?.showZoomControl }
					onChange={ ( v ) => update( 'map', v, 'showZoomControl' ) }
				/>
				<ToggleControl
					label={ __( 'Show Attribution', 'section-collection' ) }
					checked={ map?.showAttribution !== false }
					onChange={ ( v ) => update( 'map', v, 'showAttribution' ) }
					help={ __(
						'Required by OpenStreetMap terms of use.',
						'section-collection'
					) }
				/>
			</PanelBody>

			{ /* ===== Header / Content ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Content', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Header', 'section-collection' ) }
					checked={ !! header?.show }
					onChange={ ( v ) => update( 'header', v, 'show' ) }
				/>

				{ header?.show && (
					<>
						<ToggleControl
							label={ __( 'Show Badge', 'section-collection' ) }
							checked={ !! header?.showBadge }
							onChange={ ( v ) =>
								update( 'header', v, 'showBadge' )
							}
						/>
						{ header?.showBadge && (
							<TextControl
								label={ __(
									'Badge Text',
									'section-collection'
								) }
								value={ header?.badge || '' }
								onChange={ ( v ) =>
									update( 'header', v, 'badge' )
								}
							/>
						) }

						<TextControl
							label={ __( 'Title', 'section-collection' ) }
							value={ header?.title || '' }
							onChange={ ( v ) => update( 'header', v, 'title' ) }
						/>
						<SelectControl
							label={ __(
								'Title HTML Tag',
								'section-collection'
							) }
							value={ header?.titleTag || 'h2' }
							options={ titleTagOptions }
							onChange={ ( v ) =>
								update( 'header', v, 'titleTag' )
							}
						/>
						<TextareaControl
							label={ __( 'Description', 'section-collection' ) }
							value={ header?.description || '' }
							onChange={ ( v ) =>
								update( 'header', v, 'description' )
							}
							rows={ 4 }
						/>
					</>
				) }
			</PanelBody>

			{ /* ===== Contacts Repeater (sortable: each item gets its own panel + duplicate/remove) ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Contact Items', 'section-collection' ) }
				initialOpen={ false }
			>
				<ItemsPanel
					attributes={ attributes }
					setAttributes={ setAttributes }
					clientId={ clientId }
					arrKey="contacts"
					newItem={ newContact }
					ItemSettings={ ContactSettings }
					itemLabel={ __( 'Contact', 'section-collection' ) }
					activeIndex={ activeContact }
					setActiveIndex={ setActiveContact }
					design="sortable"
				/>
			</PanelBody>

			{ /* ===== Button ===== */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Button', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Button', 'section-collection' ) }
					checked={ !! button?.show }
					onChange={ ( v ) => update( 'button', v, 'show' ) }
				/>

				{ button?.show && (
					<>
						<TextControl
							label={ __( 'Button Text', 'section-collection' ) }
							value={ button?.text || '' }
							onChange={ ( v ) => update( 'button', v, 'text' ) }
						/>
						<TextControl
							label={ __( 'Link URL', 'section-collection' ) }
							type="url"
							value={ button?.link || '' }
							onChange={ ( v ) => update( 'button', v, 'link' ) }
						/>
						<SelectControl
							label={ __( 'Link Target', 'section-collection' ) }
							value={ button?.target || '_self' }
							options={ targetOptions }
							onChange={ ( v ) =>
								update( 'button', v, 'target' )
							}
						/>
						<TextControl
							label={ __(
								'Rel Attribute',
								'section-collection'
							) }
							value={ button?.rel || '' }
							onChange={ ( v ) => update( 'button', v, 'rel' ) }
							help={ __(
								'e.g. nofollow noopener',
								'section-collection'
							) }
						/>

						<hr style={ { margin: '12px 0' } } />

						<IconLibrary
							label={ __( 'Button Icon', 'section-collection' ) }
							value={ button?.icon || '' }
							onChange={ ( v ) => update( 'button', v, 'icon' ) }
						/>
						<SelectControl
							label={ __(
								'Icon Position',
								'section-collection'
							) }
							value={ button?.iconPosition || 'after' }
							options={ iconPositionOptions }
							onChange={ ( v ) =>
								update( 'button', v, 'iconPosition' )
							}
						/>
						<TextControl
							label={ __( 'Icon Gap', 'section-collection' ) }
							value={ button?.iconGap || '8px' }
							onChange={ ( v ) =>
								update( 'button', v, 'iconGap' )
							}
						/>
					</>
				) }
			</PanelBody>
		</>
	);
};

export default General;
