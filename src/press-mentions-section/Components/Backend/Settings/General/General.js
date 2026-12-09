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
import { MediaArea } from '../../../../../../../bpl-tools/Components/MediaControl/MediaControl';
import { produce } from 'immer';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	headerAlignOptions,
	columnOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		pressItems = [],
		bottomCta,
	} = attributes;

	const theme = themeStyle?.theme || 'style-1';

	// ── Press item helpers ──
	const updateItem = ( idx, key, value ) => {
		const updated = produce( pressItems, ( draft ) => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { pressItems: updated } );
	};

	const updateItemLogo = ( idx, mediaVal ) => {
		const updated = produce( pressItems, ( draft ) => {
			draft[ idx ].logo = { url: mediaVal?.url || '', id: mediaVal?.id || 0 };
		} );
		setAttributes( { pressItems: updated } );
	};

	const addItem = () => {
		setAttributes( {
			pressItems: [
				...pressItems,
				{
					id:              genId( 'pi' ),
					logo:            { url: '', id: 0 },
					logoAlt:         __( 'Publication name', 'section-collection' ),
					publicationName: __( 'PUBLICATION', 'section-collection' ),
					quote:           __( 'Your pull-quote excerpt here.', 'section-collection' ),
					articleTitle:    '',
					journalist:      '',
					publishDate:     '',
					link:            '',
					linkLabel:       __( 'Read the article', 'section-collection' ),
					linkNewTab:      true,
					isSpotlight:     false,
					accentColor:     '#6366f1',
				},
			],
		} );
	};

	const removeItem = ( idx ) => {
		setAttributes( { pressItems: pressItems.filter( ( _, i ) => i !== idx ) } );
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
					checked={ elements?.isBadge !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBadge' ) } )
					}
				/>
				{ elements?.isBadge !== false && (
					<InputControl
						className="mt5"
						label={ __( 'Badge Text', 'section-collection' ) }
						placeholder={ __( 'In The Press', 'section-collection' ) }
						value={ content?.badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ elements?.isTitle !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ elements?.isTitle !== false && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'As Featured In', 'section-collection' ) }
						value={ content?.title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ elements?.isSubtitle !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ elements?.isSubtitle !== false && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'Trusted by journalists and analysts at the world\'s leading publications.', 'section-collection' ) }
						value={ content?.subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Press Items Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Press Items', 'section-collection' ) }
				initialOpen={ false }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '12px' } }>
					{ __( 'Each item pairs a publication logo with a pull-quote excerpt and optional article context.', 'section-collection' ) }
				</p>

				{ pressItems.map( ( item, idx ) => (
					<PanelBody
						key={ item.id || idx }
						className="bPlPanelBody"
						title={ item.publicationName || `${ __( 'Item', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' } }>
							{ __( 'Publication Logo', 'section-collection' ) }
						</p>

						{ item.logo?.url && (
							<div style={ { marginBottom: '8px' } }>
								<img
									src={ item.logo.url }
									alt={ item.logoAlt || '' }
									style={ { maxHeight: '48px', maxWidth: '120px', objectFit: 'contain' } }
								/>
							</div>
						) }
						<MediaArea
							label={ __( 'Upload Logo', 'section-collection' ) }
							value={ item.logo?.url }
							onChange={ ( val ) => updateItemLogo( idx, val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Logo Alt Text', 'section-collection' ) }
							placeholder={ __( 'Publication name (required for accessibility; empty = decorative)', 'section-collection' ) }
							value={ item.logoAlt }
							onChange={ ( val ) => updateItem( idx, 'logoAlt', val ) }
						/>
						<p style={ { fontSize: '11px', color: '#9ca3af', marginTop: '2px' } }>
							{ __( 'Recommended: describe the logo for screen readers (e.g. "TechCrunch"). Leave empty only if the publication name is shown alongside the logo.', 'section-collection' ) }
						</p>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Publication Info', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Publication Name', 'section-collection' ) }
							placeholder={ __( 'e.g. TechCrunch, Forbes, Wired', 'section-collection' ) }
							value={ item.publicationName }
							onChange={ ( val ) => updateItem( idx, 'publicationName', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Per-Item Accent Color', 'section-collection' ) }
							type="color"
							value={ item.accentColor || '#6366f1' }
							onChange={ ( val ) => updateItem( idx, 'accentColor', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Pull-Quote', 'section-collection' ) }
						</p>
						<TextareaControl
							label={ __( 'Quote Text', 'section-collection' ) }
							placeholder={ __( 'A genuinely transformative product that every team should be using.', 'section-collection' ) }
							value={ item.quote }
							onChange={ ( val ) => updateItem( idx, 'quote', val ) }
							rows={ 3 }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Optional Article Context', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Article Title (optional)', 'section-collection' ) }
							placeholder={ __( 'The Best New Tools of 2026', 'section-collection' ) }
							value={ item.articleTitle }
							onChange={ ( val ) => updateItem( idx, 'articleTitle', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Journalist / Author (optional)', 'section-collection' ) }
							placeholder={ __( 'by Sarah Johnson', 'section-collection' ) }
							value={ item.journalist }
							onChange={ ( val ) => updateItem( idx, 'journalist', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Publish Date (optional)', 'section-collection' ) }
							placeholder={ __( 'March 2026', 'section-collection' ) }
							value={ item.publishDate }
							onChange={ ( val ) => updateItem( idx, 'publishDate', val ) }
						/>

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Article Link', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Link URL (optional)', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.link }
							onChange={ ( val ) => updateItem( idx, 'link', val ) }
						/>
						{ item.link && (
							<>
								<InputControl
									className="mt5"
									label={ __( 'Link Label', 'section-collection' ) }
									placeholder={ __( 'Read the article', 'section-collection' ) }
									value={ item.linkLabel }
									onChange={ ( val ) => updateItem( idx, 'linkLabel', val ) }
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ item.linkNewTab }
									onChange={ ( val ) => updateItem( idx, 'linkNewTab', val ) }
								/>
							</>
						) }

						{ ( theme === 'style-5' ) && (
							<>
								<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
									{ __( 'Spotlight Flag (Style 5)', 'section-collection' ) }
								</p>
								<ToggleControl
									label={ __( 'Feature as Hero Spotlight (Style 5 only)', 'section-collection' ) }
									checked={ item.isSpotlight }
									onChange={ ( val ) => updateItem( idx, 'isSpotlight', val ) }
								/>
								<p style={ { fontSize: '11px', color: '#9ca3af', marginTop: '2px' } }>
									{ __( 'The first item with this flag active becomes the large two-column hero card. All other items render in the compact logo strip below.', 'section-collection' ) }
								</p>
							</>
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
					{ __( '+ Add Press Item', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Display Options */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Display Options', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Pull-Quotes', 'section-collection' ) }
					checked={ elements?.isQuote !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isQuote' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Article Title', 'section-collection' ) }
					checked={ elements?.isArticleTitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isArticleTitle' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Journalist / Author', 'section-collection' ) }
					checked={ elements?.isJournalist }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isJournalist' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Publish Date', 'section-collection' ) }
					checked={ elements?.isDate }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDate' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Link Arrow', 'section-collection' ) }
					checked={ elements?.isLinkArrow !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isLinkArrow' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Logo Grayscale', 'section-collection' ) }
					checked={ elements?.isLogoGrayscale !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isLogoGrayscale' ) } )
					}
				/>
				{ elements?.isLogoGrayscale !== false && (
					<ToggleControl
						className="mt5"
						label={ __( 'Logo — Colour on Hover', 'section-collection' ) }
						checked={ elements?.isLogoColorOnHover !== false }
						onChange={ ( val ) =>
							setAttributes( { elements: updateData( elements, val, 'isLogoColorOnHover' ) } )
						}
					/>
				) }

				{ /* Style 2 — expand behaviour */ }
				{ theme === 'style-2' && (
					<ToggleControl
						className="mt10"
						label={ __( 'Expand One At A Time (Style 2)', 'section-collection' ) }
						checked={ layout?.expandOneAtATime !== false }
						onChange={ ( val ) =>
							setAttributes( { layout: updateData( layout, val, 'expandOneAtATime' ) } )
						}
					/>
				) }

				{ /* Style 4 — marquee speed */ }
				{ theme === 'style-4' && (
					<InputControl
						className="mt10"
						label={ __( 'Marquee Speed (seconds per loop)', 'section-collection' ) }
						type="number"
						value={ layout?.marqueeSpeed || 40 }
						onChange={ ( val ) =>
							setAttributes( { layout: updateData( layout, Number( val ), 'marqueeSpeed' ) } )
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

				{ ( theme === 'style-1' || theme === 'style-3' ) && (
					<>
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
					</>
				) }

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

			{ /* Section CTA */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Section CTA', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show CTA Button', 'section-collection' ) }
					checked={ elements?.isCta }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isCta' ) } )
					}
				/>
				{ elements?.isCta && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'Button Label', 'section-collection' ) }
							placeholder={ __( 'Read All Press', 'section-collection' ) }
							value={ bottomCta?.btnOneLabel }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnOneLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Button URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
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
					</>
				) }
			</PanelBody>
		</>
	);
};

export default General;
