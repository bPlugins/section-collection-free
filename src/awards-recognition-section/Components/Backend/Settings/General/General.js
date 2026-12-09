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
import { themeStyleOptions, contentAlignOptions } from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		awards = [],
		stats = [],
	} = attributes;

	const {
		badgeText,
		title,
		subtitle,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isYear,
		isAwardingBody,
		isDescription,
		isCta,
		isStatStrip,
	} = elements || {};

	const theme = themeStyle?.theme || 'style-1';

	// ── Award repeater helpers ──
	const updateAward = ( idx, key, value ) => {
		const updated = produce( awards, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { awards: updated } );
	};

	const addAward = () => {
		setAttributes( {
			awards: [
				...awards,
				{
					id:           genId( 'award' ),
					badgeImage:   '',
					awardName:    __( 'New Award', 'section-collection' ),
					awardingBody: __( 'Award Body', 'section-collection' ),
					category:     __( 'Industry', 'section-collection' ),
					year:         String( new Date().getFullYear() ),
					description:  '',
					linkUrl:      '',
					linkNewTab:   false,
					accentColor:  '#4f46e5',
					isFeatured:   false,
				},
			],
		} );
	};

	const removeAward = ( idx ) => {
		setAttributes( { awards: awards.filter( ( _, i ) => i !== idx ) } );
	};

	// ── Stat strip repeater helpers ──
	const updateStat = ( idx, key, value ) => {
		const updated = produce( stats, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { stats: updated } );
	};

	const addStat = () => {
		setAttributes( {
			stats: [
				...stats,
				{
					id:    genId( 'stat' ),
					value: '10+',
					label: __( 'Awards', 'section-collection' ),
				},
			],
		} );
	};

	const removeStat = ( idx ) => {
		setAttributes( { stats: stats.filter( ( _, i ) => i !== idx ) } );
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
						placeholder={ __( 'Recognition', 'section-collection' ) }
						value={ badgeText }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'badgeText' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Title', 'section-collection' ) }
					checked={ isTitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTitle' ) } )
					}
				/>
				{ isTitle && (
					<InputControl
						className="mt5"
						label={ __( 'Title', 'section-collection' ) }
						placeholder={ __( 'Award-winning products, recognized worldwide', 'section-collection' ) }
						value={ title }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'title' ) } )
						}
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Subtitle', 'section-collection' ) }
					checked={ isSubtitle }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSubtitle' ) } )
					}
				/>
				{ isSubtitle && (
					<TextareaControl
						className="mt5"
						label={ __( 'Subtitle', 'section-collection' ) }
						placeholder={ __( 'We are proud to be recognized by leading industry organizations.', 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show CTA Button', 'section-collection' ) }
					checked={ isCta }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isCta' ) } )
					}
				/>
				{ isCta && (
					<>
						<InputControl
							className="mt5"
							label={ __( 'CTA Label', 'section-collection' ) }
							placeholder={ __( 'View all awards', 'section-collection' ) }
							value={ ctaLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'CTA URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ ctaUrl }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaUrl' ) } )
							}
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open in new tab', 'section-collection' ) }
							checked={ ctaNewTab }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaNewTab' ) } )
							}
						/>
					</>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Stat Strip', 'section-collection' ) }
					checked={ isStatStrip }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isStatStrip' ) } )
					}
				/>
			</PanelBody>

			{ /* Award Card Visibility */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Award Card Elements', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Awarding Body', 'section-collection' ) }
					checked={ isAwardingBody }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isAwardingBody' ) } )
					}
				/>
				<ToggleControl
					label={ __( 'Show Year', 'section-collection' ) }
					checked={ isYear }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isYear' ) } )
					}
				/>
				<ToggleControl
					label={ __( 'Show Description', 'section-collection' ) }
					checked={ isDescription }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDescription' ) } )
					}
				/>
			</PanelBody>

			{ /* Awards repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Awards', 'section-collection' ) }
				initialOpen={ false }
			>
				{ awards.map( ( item, idx ) => (
					<PanelBody
						key={ item.id || idx }
						className="bPlPanelBody"
						title={ item.awardName
							? `${ item.awardName }${ item.awardingBody ? ` — ${ item.awardingBody }` : '' }`
							: `${ __( 'Award', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<InputControl
							label={ __( 'Award Name', 'section-collection' ) }
							placeholder={ __( 'Leader — Spring 2025', 'section-collection' ) }
							value={ item.awardName }
							onChange={ ( val ) => updateAward( idx, 'awardName', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Awarding Body', 'section-collection' ) }
							placeholder={ __( 'G2', 'section-collection' ) }
							value={ item.awardingBody }
							onChange={ ( val ) => updateAward( idx, 'awardingBody', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Category', 'section-collection' ) }
							placeholder={ __( 'Industry', 'section-collection' ) }
							value={ item.category }
							onChange={ ( val ) => updateAward( idx, 'category', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Year', 'section-collection' ) }
							placeholder={ __( '2025', 'section-collection' ) }
							value={ item.year }
							onChange={ ( val ) => updateAward( idx, 'year', val ) }
						/>
						<TextareaControl
							className="mt5"
							label={ __( 'Description (optional)', 'section-collection' ) }
							placeholder={ __( 'A short description of this recognition…', 'section-collection' ) }
							value={ item.description }
							onChange={ ( val ) => updateAward( idx, 'description', val ) }
							rows={ 2 }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Badge Image URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.badgeImage }
							onChange={ ( val ) => updateAward( idx, 'badgeImage', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Link URL (optional)', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.linkUrl }
							onChange={ ( val ) => updateAward( idx, 'linkUrl', val ) }
						/>
						<ToggleControl
							className="mt5"
							label={ __( 'Open link in new tab', 'section-collection' ) }
							checked={ item.linkNewTab }
							onChange={ ( val ) => updateAward( idx, 'linkNewTab', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Per-item Accent Color', 'section-collection' ) }
							placeholder={ __( '#4f46e5', 'section-collection' ) }
							value={ item.accentColor }
							onChange={ ( val ) => updateAward( idx, 'accentColor', val ) }
						/>
						<ToggleControl
							className="mt10"
							label={ __( 'Featured (Style 5 highlight)', 'section-collection' ) }
							checked={ item.isFeatured }
							onChange={ ( val ) => updateAward( idx, 'isFeatured', val ) }
						/>

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeAward( idx ) }
						>
							{ __( 'Remove Award', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addAward }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Award', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Stat Strip repeater */ }
			{ isStatStrip && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Stat Strip', 'section-collection' ) }
					initialOpen={ false }
				>
					{ stats.map( ( stat, idx ) => (
						<div key={ stat.id || idx } style={ { display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' } }>
							<div style={ { flex: 1 } }>
								<InputControl
									label={ __( 'Value', 'section-collection' ) }
									placeholder={ __( '40+', 'section-collection' ) }
									value={ stat.value }
									onChange={ ( val ) => updateStat( idx, 'value', val ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'Label', 'section-collection' ) }
									placeholder={ __( 'Awards won', 'section-collection' ) }
									value={ stat.label }
									onChange={ ( val ) => updateStat( idx, 'label', val ) }
								/>
							</div>
							<Button
								isDestructive
								variant="tertiary"
								onClick={ () => removeStat( idx ) }
							>
								{ __( '✕', 'section-collection' ) }
							</Button>
						</div>
					) ) }

					<Button
						className="mt5"
						variant="secondary"
						onClick={ addStat }
						style={ { width: '100%' } }
					>
						{ __( '+ Add Stat', 'section-collection' ) }
					</Button>
				</PanelBody>
			) }

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
					value={ layout?.contentAlign || 'center' }
					options={ contentAlignOptions }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'contentAlign' ) } )
					}
				/>

				{ ( theme === 'style-1' || theme === 'style-4' ) && (
					<>
						<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Grid Columns', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Desktop', 'section-collection' ) }
							type="number"
							min={ 1 }
							max={ 4 }
							value={ layout?.columns?.desktop }
							onChange={ ( val ) =>
								setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 3, 'columns', 'desktop' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Tablet', 'section-collection' ) }
							type="number"
							min={ 1 }
							max={ 3 }
							value={ layout?.columns?.tablet }
							onChange={ ( val ) =>
								setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 2, 'columns', 'tablet' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Mobile', 'section-collection' ) }
							type="number"
							min={ 1 }
							max={ 2 }
							value={ layout?.columns?.mobile }
							onChange={ ( val ) =>
								setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 1, 'columns', 'mobile' ) } )
							}
						/>
					</>
				) }

				{ theme === 'style-2' && (
					<InputControl
						className="mt10"
						label={ __( 'Marquee Speed (seconds)', 'section-collection' ) }
						type="number"
						min={ 10 }
						max={ 120 }
						step={ 5 }
						value={ layout?.marqueeSpeed || 40 }
						onChange={ ( val ) =>
							setAttributes( { layout: updateData( layout, parseInt( val, 10 ) || 40, 'marqueeSpeed' ) } )
						}
					/>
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
		</>
	);
};

export default General;
