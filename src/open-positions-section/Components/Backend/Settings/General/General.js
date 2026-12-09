import { __ } from '@wordpress/i18n';
import {
	PanelBody,
	SelectControl,
	ToggleControl,
	__experimentalInputControl as InputControl,
	__experimentalUnitControl as UnitControl,
	TextareaControl,
} from '@wordpress/components';
import { Flex } from '@wordpress/components';
import { BoxControl, Device, ItemsPanel, Label } from '../../../../../../../bpl-tools/Components';
import { updateData, genId } from '../../../../utils/functions';
import {
	themeStyleOptions,
	contentAlignOptions,
} from '../../../../utils/options';
import BenefitSettings from './BenefitSettings';
import PositionSettings from './PositionSettings';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
	} = attributes;

	const {
		badgeText,
		title,
		subtitle,
		showBenefits,
		benefits = [],
		positions = [],
		showCta,
		ctaLabel,
		ctaUrl,
		ctaNewTab,
		ctaSecondaryLabel,
		ctaSecondaryUrl,
		ctaSecondaryNewTab,
		noPositionsText,
		applyButtonLabel,
	} = content || {};

	const {
		isBadge,
		isTitle,
		isSubtitle,
		isBenefits,
		isDepartmentFilter,
		isApplyButton,
		isSecondaryBtn,
	} = elements || {};

	const setPositions = ( newPositions ) =>
		setAttributes( { content: updateData( content, newPositions, 'positions' ) } );

	const setBenefits = ( newBenefits ) =>
		setAttributes( { content: updateData( content, newBenefits, 'benefits' ) } );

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
						placeholder={ __( "We're Hiring", 'section-collection' ) }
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
						placeholder={ __( 'Join Our Team', 'section-collection' ) }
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
						placeholder={ __( "We're a remote-first team building something people love.", 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Benefits / Perks */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Benefits & Perks', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Benefits Strip', 'section-collection' ) }
					checked={ isBenefits }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isBenefits' ) } )
					}
				/>
				{ isBenefits && (
					<ToggleControl
						label={ __( 'Benefits Visible', 'section-collection' ) }
						checked={ showBenefits }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'showBenefits' ) } )
						}
					/>
				) }

				{ isBenefits && showBenefits && (
					<ItemsPanel
						design="all"
						value={ benefits }
						onChange={ setBenefits }
						newItem={ {
							id:          genId( 'ben' ),
							icon:        'star',
							label:       __( 'New Perk', 'section-collection' ),
							description: __( 'Describe this benefit in a short sentence.', 'section-collection' ),
						} }
						itemLabel={ __( 'Perk', 'section-collection' ) }
						ItemSettings={ BenefitSettings }
						title="label"
					/>
				) }
			</PanelBody>

			{ /* Positions Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Open Positions', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Department Filter', 'section-collection' ) }
					checked={ isDepartmentFilter }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDepartmentFilter' ) } )
					}
				/>
				<p style={ { fontSize: '12px', color: '#6b7280', marginTop: '4px', marginBottom: '12px' } }>
					{ __( 'Filter pills appear in Styles 1 and 3. Style 2 groups visually by department. Style 4 is a table.', 'section-collection' ) }
				</p>

				<ToggleControl
					label={ __( 'Show Apply Button', 'section-collection' ) }
					checked={ isApplyButton }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isApplyButton' ) } )
					}
				/>

				{ isApplyButton && (
					<InputControl
						className="mt5"
						label={ __( 'Apply Button Label', 'section-collection' ) }
						placeholder={ __( 'Apply Now', 'section-collection' ) }
						value={ applyButtonLabel }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'applyButtonLabel' ) } )
						}
					/>
				) }

				<InputControl
					className="mt10"
					label={ __( 'No Positions Message', 'section-collection' ) }
					placeholder={ __( 'No open positions right now — check back soon.', 'section-collection' ) }
					value={ noPositionsText }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'noPositionsText' ) } )
					}
				/>

				<ItemsPanel
					design="sortable"
					value={ positions }
					onChange={ setPositions }
					newItem={ {
						id:            genId( 'pos' ),
						title:         __( 'New Role', 'section-collection' ),
						department:    __( 'Engineering', 'section-collection' ),
						location:      __( 'Remote', 'section-collection' ),
						type:          'Full-time',
						description:   __( 'Describe this role in one or two clear sentences.', 'section-collection' ),
						applyUrl:      '#',
						applyNewTab:   false,
						isHighlighted: false,
					} }
					itemLabel={ __( 'Position', 'section-collection' ) }
					ItemSettings={ PositionSettings }
					title="title"
				/>
			</PanelBody>

			{ /* Call to Action */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Call to Action', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show CTA Buttons', 'section-collection' ) }
					checked={ showCta }
					onChange={ ( val ) =>
						setAttributes( { content: updateData( content, val, 'showCta' ) } )
					}
				/>

				{ showCta && (
					<>
						<p style={ { fontSize: '12px', fontWeight: 600, marginTop: '12px', marginBottom: '4px' } }>
							{ __( 'Primary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Button Text', 'section-collection' ) }
							placeholder={ __( 'View All Openings', 'section-collection' ) }
							value={ ctaLabel }
							onChange={ ( val ) =>
								setAttributes( { content: updateData( content, val, 'ctaLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'Button URL', 'section-collection' ) }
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

						<ToggleControl
							className="mt10"
							label={ __( 'Show Secondary Button', 'section-collection' ) }
							checked={ isSecondaryBtn }
							onChange={ ( val ) =>
								setAttributes( { elements: updateData( elements, val, 'isSecondaryBtn' ) } )
							}
						/>
						{ isSecondaryBtn && (
							<>
								<InputControl
									className="mt5"
									label={ __( 'Secondary Button Text', 'section-collection' ) }
									placeholder={ __( 'Learn About Culture', 'section-collection' ) }
									value={ ctaSecondaryLabel }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryLabel' ) } )
									}
								/>
								<InputControl
									className="mt5"
									label={ __( 'Secondary Button URL', 'section-collection' ) }
									placeholder={ __( 'https://…', 'section-collection' ) }
									value={ ctaSecondaryUrl }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryUrl' ) } )
									}
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ ctaSecondaryNewTab }
									onChange={ ( val ) =>
										setAttributes( { content: updateData( content, val, 'ctaSecondaryNewTab' ) } )
									}
								/>
							</>
						) }
					</>
				) }
			</PanelBody>

			{ /* Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<SelectControl
					label={ __( 'Header Alignment', 'section-collection' ) }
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
				<Flex className="mt10 mb5">
					<Label className="mt0">{ __( 'Section Margin', 'section-collection' ) }</Label>
					<Device />
				</Flex>
				<BoxControl
					values={ wrapper?.margin?.[ device ] }
					onChange={ ( values ) =>
						setAttributes( { wrapper: updateData( wrapper, values, 'margin', device ) } )
					}
				/>
			</PanelBody>
		</>
	);
};

export default General;
