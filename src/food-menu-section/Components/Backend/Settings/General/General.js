import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	Button,
	TextareaControl,
	CheckboxControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, Label } from '../../../../../../../bpl-tools/Components';
import { produce } from 'immer';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	headerAlignOptions,
	currencyPositionOptions,
	columnOptions,
	dietaryBadgeAllOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		menuItems = [],
		currency,
		bottomCta,
	} = attributes;

	const theme = themeStyle?.theme || 'style-1';

	// ── Menu item helpers ──
	const updateItem = ( idx, key, value ) => {
		const updated = produce( menuItems, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { menuItems: updated } );
	};

	const addItem = () => {
		setAttributes( {
			menuItems: [
				...menuItems,
				{
					id:           genId( 'item' ),
					name:         __( 'New Dish', 'section-collection' ),
					category:     __( 'Mains', 'section-collection' ),
					description:  __( 'Short description of this dish.', 'section-collection' ),
					price:        '12.99',
					oldPrice:     '',
					image:        '',
					imageAlt:     '',
					badgeLabel:   '',
					badgeColor:   '#f59e0b',
					dietaryBadges: [],
					isSpotlight:  false,
					isUnavailable: false,
					linkUrl:      '',
					linkNewTab:   false,
				},
			],
		} );
	};

	const removeItem = ( idx ) => {
		setAttributes( { menuItems: menuItems.filter( ( _, i ) => i !== idx ) } );
	};

	// Toggle a dietary badge on/off for a given item
	const toggleDietary = ( itemIdx, badgeValue, checked ) => {
		const updated = produce( menuItems, draft => {
			const current = draft[ itemIdx ].dietaryBadges || [];
			if ( checked ) {
				if ( ! current.includes( badgeValue ) ) {
					draft[ itemIdx ].dietaryBadges = [ ...current, badgeValue ];
				}
			} else {
				draft[ itemIdx ].dietaryBadges = current.filter( ( b ) => b !== badgeValue );
			}
		} );
		setAttributes( { menuItems: updated } );
	};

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
					value={ theme }
					options={ themeStyleOptions }
					onChange={ ( val ) =>
						setAttributes( { themeStyle: updateData( themeStyle, val, 'theme' ) } )
					}
				/>
			</PanelBody>

			{ /* Section Header */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section Header', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
					value={ content?.headerAlign || 'center' }
					options={ headerAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'headerAlign' ) } )
					}
				/>

				<ToggleControl
					className="mt10"
					label={ __( 'Show Badge', 'section-collection' ) }
					checked={ elements?.isBadge }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ elements?.isBadge && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'Our Menu', 'section-collection' ) }
						value={ content?.badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ elements?.isTitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ elements?.isTitle && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'What We Serve', 'section-collection' ) }
						value={ content?.title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ elements?.isSubtitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ elements?.isSubtitle && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'Fresh ingredients, crafted with love.', 'section-collection' ) }
						value={ content?.subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Menu Items Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Menu Items', 'section-collection' ) }
				initialOpen={ false }
			>
				{ menuItems.map( ( item, idx ) => (
					<PanelBody
						key={ item.id || idx }
						className="bPlPanelBody"
						title={ item.name || `${ __( 'Item', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' } }>
							{ __( 'Basic Info', 'section-collection' ) }
						</p>

						<InputControl
							label={ __( 'Item Name', 'section-collection' ) }
							placeholder={ __( 'Margherita Pizza', 'section-collection' ) }
							value={ item.name }
							onChange={ ( val ) => updateItem( idx, 'name', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Category', 'section-collection' ) }
							placeholder={ __( 'e.g. Starters, Mains, Desserts', 'section-collection' ) }
							value={ item.category }
							onChange={ ( val ) => updateItem( idx, 'category', val ) }
						/>
						<TextareaControl
							className="mt5"
							label={ __( 'Description', 'section-collection' ) }
							placeholder={ __( 'Short description…', 'section-collection' ) }
							value={ item.description }
							onChange={ ( val ) => updateItem( idx, 'description', val ) }
							rows={ 2 }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Pricing', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Price', 'section-collection' ) }
							placeholder={ __( '12.99', 'section-collection' ) }
							value={ item.price }
							onChange={ ( val ) => updateItem( idx, 'price', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Old / Strike-through Price (optional)', 'section-collection' ) }
							placeholder={ __( '16.99', 'section-collection' ) }
							value={ item.oldPrice }
							onChange={ ( val ) => updateItem( idx, 'oldPrice', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Image', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Image URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.image }
							onChange={ ( val ) => updateItem( idx, 'image', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Image Alt Text (required for accessibility)', 'section-collection' ) }
							placeholder={ __( 'Describe the dish for screen readers', 'section-collection' ) }
							value={ item.imageAlt }
							onChange={ ( val ) => updateItem( idx, 'imageAlt', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Badge Chip', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Badge Label (e.g. Popular, New, Spicy)', 'section-collection' ) }
							placeholder={ __( 'Popular', 'section-collection' ) }
							value={ item.badgeLabel }
							onChange={ ( val ) => updateItem( idx, 'badgeLabel', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Badge Color', 'section-collection' ) }
							type="color"
							value={ item.badgeColor || '#f59e0b' }
							onChange={ ( val ) => updateItem( idx, 'badgeColor', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Dietary Badges', 'section-collection' ) }
						</p>
						<div style={ { display: 'flex', flexWrap: 'wrap', gap: '4px 12px' } }>
							{ dietaryBadgeAllOptions.map( ( opt ) => (
								<CheckboxControl
									key={ opt.value }
									label={ opt.value }
									checked={ ( item.dietaryBadges || [] ).includes( opt.value ) }
									onChange={ ( checked ) => toggleDietary( idx, opt.value, checked ) }
								/>
							) ) }
						</div>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Flags & Link', 'section-collection' ) }
						</p>
						<ToggleControl
							label={ __( 'Feature as Spotlight (Style 5 hero)', 'section-collection' ) }
							checked={ item.isSpotlight }
							onChange={ ( val ) => updateItem( idx, 'isSpotlight', val ) }
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Mark as Unavailable (86\'d)', 'section-collection' ) }
							checked={ item.isUnavailable }
							onChange={ ( val ) => updateItem( idx, 'isUnavailable', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Link URL (optional)', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.linkUrl }
							onChange={ ( val ) => updateItem( idx, 'linkUrl', val ) }
						/>
						{ item.linkUrl && (
							<ToggleControl
								className="mt5"
								label={ __( 'Open link in new tab', 'section-collection' ) }
								checked={ item.linkNewTab }
								onChange={ ( val ) => updateItem( idx, 'linkNewTab', val ) }
							/>
						) }

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeItem( idx ) }
						>
							{ __( 'Remove Item', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addItem }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Menu Item', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Currency & Pricing */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Currency & Pricing', 'section-collection' ) }
				initialOpen={ false }
			>
				<InputControl
					label={ __( 'Currency Symbol', 'section-collection' ) }
					placeholder={ __( '$', 'section-collection' ) }
					value={ currency?.symbol }
					onChange={ ( val ) =>
						setAttributes( { currency: updateData( currency, val, 'symbol' ) } )
					}
				/>
				<SelectControl
					className="mt10"
					label={ __( 'Symbol Position', 'section-collection' ) }
					value={ currency?.position || 'prefix' }
					options={ currencyPositionOptions }
					onChange={ ( val ) =>
						setAttributes( { currency: updateData( currency, val, 'position' ) } )
					}
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Show Strike-through Old Price', 'section-collection' ) }
					checked={ elements?.isOldPrice !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isOldPrice' ) } )
					}
				/>
			</PanelBody>

			{ /* Display Options */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Display Options', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Item Images', 'section-collection' ) }
					checked={ elements?.isImages !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isImages' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Badge Chips', 'section-collection' ) }
					checked={ elements?.isBadgeChip !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadgeChip' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Dietary Badges', 'section-collection' ) }
					checked={ elements?.isDietaryBadges !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDietaryBadges' ) } )
					}
				/>
				{ elements?.isDietaryBadges !== false && (
					<ToggleControl
						className="mt5"
						label={ __( 'Show Dietary Legend below menu', 'section-collection' ) }
						checked={ elements?.isDietaryLegend }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isDietaryLegend' ) } )
						}
					/>
				) }
				{ ( theme === 'style-1' ) && (
					<ToggleControl
						className="mt5"
						label={ __( 'Show Category Filter Pills', 'section-collection' ) }
						checked={ elements?.isCategoryFilter !== false }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isCategoryFilter' ) } )
						}
					/>
				) }
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<InputControl
					label={ __( 'Container Max Width', 'section-collection' ) }
					placeholder={ __( '1200px', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
					}
				/>

				<p style={ { fontSize: '12px', fontWeight: 600, color: '#374151', marginTop: '12px', marginBottom: '4px' } }>
					{ __( 'Grid Columns', 'section-collection' ) }
				</p>
				<SelectControl
					label={ __( 'Desktop', 'section-collection' ) }
					value={ layout?.columns?.desktop || 3 }
					options={ columnOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, Number( val ), 'columns', 'desktop' ) } )
					}
				/>
				<SelectControl
					className="mt5"
					label={ __( 'Tablet', 'section-collection' ) }
					value={ layout?.columns?.tablet || 2 }
					options={ columnOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, Number( val ), 'columns', 'tablet' ) } )
					}
				/>

				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Section Padding', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ wrapper?.padding?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { wrapper: updateData( wrapper, values, 'padding', device ) } )
					}
				/>
			</PanelBody>

			{ /* Bottom CTA */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show CTA Buttons', 'section-collection' ) }
					checked={ elements?.isCta }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isCta' ) } )
					}
				/>
				{ elements?.isCta && (
					<>
						<p style={ { fontSize: '12px', fontWeight: 600, color: '#374151', marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Primary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'View Full Menu', 'section-collection' ) }
							value={ bottomCta?.btnOneLabel }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnOneLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'URL', 'section-collection' ) }
							placeholder={ __( '#', 'section-collection' ) }
							value={ bottomCta?.btnOneUrl }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnOneUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ bottomCta?.btnOneNewTab }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnOneNewTab' ) } )
							}
						/>
						<p style={ { fontSize: '12px', fontWeight: 600, color: '#374151', marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Secondary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'Reserve a Table', 'section-collection' ) }
							value={ bottomCta?.btnTwoLabel }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnTwoLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'URL', 'section-collection' ) }
							placeholder={ __( '#', 'section-collection' ) }
							value={ bottomCta?.btnTwoUrl }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnTwoUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ bottomCta?.btnTwoNewTab }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnTwoNewTab' ) } )
							}
						/>
					</>
				) }
			</PanelBody>
		</>
	);
};

export default General;
