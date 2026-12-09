import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	Button,
	TextareaControl,
	__experimentalInputControl as InputControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, Label } from '../../../../../../../bpl-tools/Components';
import { produce } from 'immer';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	headerAlignOptions,
	panelLayoutOptions,
	panelTransitionOptions,
	panelImageFrameOptions,
	bulletIconStyleOptions,
	tabIconOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		tabs = [],
		defaultActiveTab,
		panelLayout,
		panelTransition,
		panelImageFrame,
		bulletIconStyle,
		bottomCta,
	} = attributes;

	const theme = themeStyle?.theme || 'style-1';
	const isStyle5 = theme === 'style-5';

	// ── Tab repeater helpers ──
	const updateTab = ( idx, key, value ) => {
		const updated = produce( tabs, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { tabs: updated } );
	};

	const addTab = () => {
		setAttributes( {
			tabs: [
				...tabs,
				{
					id:              genId( 'tab' ),
					tabLabel:        __( 'New Feature', 'section-collection' ),
					tabIcon:         'bolt',
					badge:           '',
					panelTitle:      __( 'Feature Title', 'section-collection' ),
					panelSubtitle:   '',
					panelDescription: __( 'Describe this feature in a few sentences.', 'section-collection' ),
					panelBullets: [
						{ id: genId( 'b' ), icon: 'check', text: __( 'Benefit one', 'section-collection' ) },
					],
					panelImage:    '',
					panelImageAlt: '',
					panelCtaLabel: __( 'Learn more', 'section-collection' ),
					panelCtaUrl:   '',
					panelCtaNewTab: false,
				},
			],
		} );
	};

	const removeTab = ( idx ) => {
		setAttributes( { tabs: tabs.filter( ( _, i ) => i !== idx ) } );
	};

	// ── Bullet helpers ──
	const updateBullet = ( tabIdx, bIdx, key, value ) => {
		const updated = produce( tabs, draft => {
			draft[ tabIdx ].panelBullets[ bIdx ][ key ] = value;
		} );
		setAttributes( { tabs: updated } );
	};

	const addBullet = ( tabIdx ) => {
		const updated = produce( tabs, draft => {
			if ( ! draft[ tabIdx ].panelBullets ) draft[ tabIdx ].panelBullets = [];
			draft[ tabIdx ].panelBullets.push( {
				id:   genId( 'b' ),
				icon: 'check',
				text: __( 'New benefit', 'section-collection' ),
			} );
		} );
		setAttributes( { tabs: updated } );
	};

	const removeBullet = ( tabIdx, bIdx ) => {
		const updated = produce( tabs, draft => {
			draft[ tabIdx ].panelBullets.splice( bIdx, 1 );
		} );
		setAttributes( { tabs: updated } );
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
						placeholder={ __( 'Features', 'section-collection' ) }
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
						placeholder={ __( 'Everything you need, in one place', 'section-collection' ) }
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
						placeholder={ __( 'Switch between features to see how it all fits together.', 'section-collection' ) }
						value={ content?.subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Feature Tabs Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Feature Tabs', 'section-collection' ) }
				initialOpen={ false }
			>
				{ tabs.map( ( tab, idx ) => (
					<PanelBody
						key={ tab.id || idx }
						className="bPlPanelBody"
						title={ tab.tabLabel || `${ __( 'Tab', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' } }>
							{ __( 'Tab Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Tab Label', 'section-collection' ) }
							placeholder={ __( 'Dashboard', 'section-collection' ) }
							value={ tab.tabLabel }
							onChange={ ( val ) => updateTab( idx, 'tabLabel', val ) }
						/>
						<SelectControl
							className="mt5"
							label={ __( 'Tab Icon', 'section-collection' ) }
							value={ tab.tabIcon }
							options={ tabIconOptions }
							onChange={ ( val ) => updateTab( idx, 'tabIcon', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Badge (optional)', 'section-collection' ) }
							placeholder={ __( 'New', 'section-collection' ) }
							value={ tab.badge }
							onChange={ ( val ) => updateTab( idx, 'badge', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Panel Content', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Panel Title', 'section-collection' ) }
							placeholder={ __( 'Feature headline', 'section-collection' ) }
							value={ tab.panelTitle }
							onChange={ ( val ) => updateTab( idx, 'panelTitle', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Panel Subtitle (optional)', 'section-collection' ) }
							placeholder={ __( 'Short eyebrow line', 'section-collection' ) }
							value={ tab.panelSubtitle }
							onChange={ ( val ) => updateTab( idx, 'panelSubtitle', val ) }
						/>
						<TextareaControl
							className="mt5"
							label={ __( 'Panel Description', 'section-collection' ) }
							placeholder={ __( 'Describe this feature in a few sentences.', 'section-collection' ) }
							value={ tab.panelDescription }
							onChange={ ( val ) => updateTab( idx, 'panelDescription', val ) }
							rows={ 3 }
						/>

						{ /* Bullets sub-repeater */ }
						{ elements?.showBullets !== false && (
							<>
								<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
									{ __( 'Bullets', 'section-collection' ) }
								</p>
								{ ( tab.panelBullets || [] ).map( ( bullet, bIdx ) => (
									<div
										key={ bullet.id || bIdx }
										style={ { display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '6px' } }
									>
										<div style={ { flex: 1 } }>
											<InputControl
												label={ bIdx === 0 ? __( 'Bullet text', 'section-collection' ) : undefined }
												placeholder={ __( 'Bullet point', 'section-collection' ) }
												value={ bullet.text }
												onChange={ ( val ) => updateBullet( idx, bIdx, 'text', val ) }
											/>
										</div>
										<Button
											isDestructive
											variant="tertiary"
											onClick={ () => removeBullet( idx, bIdx ) }
											style={ { marginTop: bIdx === 0 ? '18px' : '0' } }
										>
											{ __( '✕', 'section-collection' ) }
										</Button>
									</div>
								) ) }
								<Button
									className="mt5"
									variant="secondary"
									onClick={ () => addBullet( idx ) }
									style={ { width: '100%' } }
								>
									{ __( '+ Add Bullet', 'section-collection' ) }
								</Button>
							</>
						) }

						{ /* Image */ }
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Panel Image', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Image URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ tab.panelImage }
							onChange={ ( val ) => updateTab( idx, 'panelImage', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Image Alt Text', 'section-collection' ) }
							placeholder={ __( 'Describe the screenshot for screen readers', 'section-collection' ) }
							value={ tab.panelImageAlt }
							onChange={ ( val ) => updateTab( idx, 'panelImageAlt', val ) }
						/>

						{ /* Per-tab CTA */ }
						{ elements?.showPanelLink && (
							<>
								<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
									{ __( 'Panel CTA Link', 'section-collection' ) }
								</p>
								<InputControl
									label={ __( 'CTA Label', 'section-collection' ) }
									placeholder={ __( 'Learn more', 'section-collection' ) }
									value={ tab.panelCtaLabel }
									onChange={ ( val ) => updateTab( idx, 'panelCtaLabel', val ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'CTA URL', 'section-collection' ) }
									placeholder={ __( 'https://…', 'section-collection' ) }
									value={ tab.panelCtaUrl }
									onChange={ ( val ) => updateTab( idx, 'panelCtaUrl', val ) }
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ tab.panelCtaNewTab }
									onChange={ ( val ) => updateTab( idx, 'panelCtaNewTab', val ) }
								/>
							</>
						) }

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeTab( idx ) }
						>
							{ __( 'Remove Tab', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addTab }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Tab', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Panel Visibility */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Panel Elements', 'section-collection' ) }
				initialOpen={ false }
			>
				<InputControl
					label={ __( 'Default Active Tab (0-based index)', 'section-collection' ) }
					type="number"
					min={ 0 }
					max={ Math.max( 0, tabs.length - 1 ) }
					value={ defaultActiveTab }
					onChange={ ( val ) =>
						setAttributes( { defaultActiveTab: parseInt( val, 10 ) || 0 } )
					}
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Show Bullet Points', 'section-collection' ) }
					checked={ elements?.showBullets !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'showBullets' ) } )
					}
				/>
				{ elements?.showBullets !== false && (
					<SelectControl
						className="mt5"
						label={ __( 'Bullet Icon Style', 'section-collection' ) }
						value={ bulletIconStyle }
						options={ bulletIconStyleOptions }
						onChange={ ( val ) => setAttributes( { bulletIconStyle: val } ) }
					/>
				) }
				<ToggleControl
					className="mt10"
					label={ __( 'Show Panel CTA Link', 'section-collection' ) }
					checked={ elements?.showPanelLink }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'showPanelLink' ) } )
					}
				/>
				<ToggleControl
					className="mt10"
					label={ __( 'Show Device Frame', 'section-collection' ) }
					checked={ elements?.isDeviceFrame }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDeviceFrame' ) } )
					}
				/>
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				{ ! isStyle5 && (
					<>
						<SelectControl
							label={ __( 'Panel Layout', 'section-collection' ) }
							value={ panelLayout }
							options={ panelLayoutOptions }
							onChange={ ( val ) => setAttributes( { panelLayout: val } ) }
						/>
						<SelectControl
							className="mt10"
							label={ __( 'Panel Transition', 'section-collection' ) }
							value={ panelTransition }
							options={ panelTransitionOptions }
							onChange={ ( val ) => setAttributes( { panelTransition: val } ) }
						/>
					</>
				) }
				<SelectControl
					className={ isStyle5 ? '' : 'mt10' }
					label={ __( 'Image Frame', 'section-collection' ) }
					value={ panelImageFrame }
					options={ panelImageFrameOptions }
					onChange={ ( val ) => setAttributes( { panelImageFrame: val } ) }
				/>
				<InputControl
					className="mt10"
					label={ __( 'Container Max Width', 'section-collection' ) }
					placeholder={ __( '1200px', 'section-collection' ) }
					value={ layout?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'maxWidth' ) } )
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
				title={ __( 'Bottom CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Bottom CTA', 'section-collection' ) }
					checked={ elements?.isBottomCta }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBottomCta' ) } )
					}
				/>
				{ elements?.isBottomCta && (
					<>
						<p style={ { fontSize: '12px', fontWeight: 600, color: '#374151', marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Primary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'Get started free', 'section-collection' ) }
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
							placeholder={ __( 'See all features', 'section-collection' ) }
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
