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
	imageAspectOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		grid,
		projects = [],
		filter,
		bottomCta,
	} = attributes;

	const theme = themeStyle?.theme || 'style-1';

	// ── Project helpers ──
	const updateProject = ( idx, key, value ) => {
		const updated = produce( projects, ( draft ) => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { projects: updated } );
	};

	const updateProjectImage = ( idx, mediaVal ) => {
		const updated = produce( projects, ( draft ) => {
			draft[ idx ].image = { url: mediaVal?.url || '', id: mediaVal?.id || 0 };
		} );
		setAttributes( { projects: updated } );
	};

	const addProject = () => {
		setAttributes( {
			projects: [
				...projects,
				{
					id:               genId( 'proj' ),
					image:            { url: '', id: 0 },
					imageAlt:         '',
					title:            __( 'New Project', 'section-collection' ),
					client:           '',
					year:             String( new Date().getFullYear() ),
					category:         __( 'Design', 'section-collection' ),
					tags:             '',
					description:      '',
					projectUrl:       '',
					projectUrlLabel:  __( 'View Project', 'section-collection' ),
					projectUrlNewTab: true,
					caseStudyUrl:     '',
					caseStudyUrlLabel: __( 'Read Case Study', 'section-collection' ),
					caseStudyUrlNewTab: true,
					isFeatured:       false,
					accentColor:      '#6366f1',
				},
			],
		} );
	};

	const removeProject = ( idx ) => {
		setAttributes( { projects: projects.filter( ( _, i ) => i !== idx ) } );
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
						placeholder={ __( 'Our Work', 'section-collection' ) }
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
						placeholder={ __( 'Featured Projects', 'section-collection' ) }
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
						placeholder={ __( 'A selection of recent work across design, development, and strategy.', 'section-collection' ) }
						value={ content?.subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }
			</PanelBody>

			{ /* Projects Repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Projects', 'section-collection' ) }
				initialOpen={ false }
			>
				<p style={ { fontSize: '12px', color: '#6b7280', marginBottom: '12px' } }>
					{ __( 'Each project stores image, title, client, year, category, service tags, description, and links.', 'section-collection' ) }
				</p>

				{ projects.map( ( project, idx ) => (
					<PanelBody
						key={ project.id || idx }
						className="bPlPanelBody"
						title={ project.title || `${ __( 'Project', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						{ /* Image */ }
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' } }>
							{ __( 'Project Image', 'section-collection' ) }
						</p>
						{ project.image?.url && (
							<div style={ { marginBottom: '8px' } }>
								<img
									src={ project.image.url }
									alt={ project.imageAlt || '' }
									style={ { width: '100%', maxHeight: '120px', objectFit: 'cover', borderRadius: '6px' } }
								/>
							</div>
						) }
						<MediaArea
							label={ __( 'Upload Image', 'section-collection' ) }
							value={ project.image?.url }
							onChange={ ( val ) => updateProjectImage( idx, val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Image Alt Text', 'section-collection' ) }
							placeholder={ __( 'Describe the project image for screen readers', 'section-collection' ) }
							value={ project.imageAlt }
							onChange={ ( val ) => updateProject( idx, 'imageAlt', val ) }
						/>

						{ /* Core fields */ }
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Project Details', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Project Title', 'section-collection' ) }
							placeholder={ __( 'Brand Redesign', 'section-collection' ) }
							value={ project.title }
							onChange={ ( val ) => updateProject( idx, 'title', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Client Name', 'section-collection' ) }
							placeholder={ __( 'Acme Corp', 'section-collection' ) }
							value={ project.client }
							onChange={ ( val ) => updateProject( idx, 'client', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Year', 'section-collection' ) }
							placeholder={ __( '2025', 'section-collection' ) }
							value={ project.year }
							onChange={ ( val ) => updateProject( idx, 'year', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Category (used for filter)', 'section-collection' ) }
							placeholder={ __( 'Branding', 'section-collection' ) }
							value={ project.category }
							onChange={ ( val ) => updateProject( idx, 'category', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Tags (comma-separated)', 'section-collection' ) }
							placeholder={ __( 'Brand Strategy, Visual Identity, Typography', 'section-collection' ) }
							value={ project.tags }
							onChange={ ( val ) => updateProject( idx, 'tags', val ) }
						/>
						<TextareaControl
							className="mt5"
							label={ __( 'Short Description', 'section-collection' ) }
							placeholder={ __( 'A brief overview of this project.', 'section-collection' ) }
							value={ project.description }
							onChange={ ( val ) => updateProject( idx, 'description', val ) }
							rows={ 3 }
						/>

						{ /* Links */ }
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Project Link', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Project URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ project.projectUrl }
							onChange={ ( val ) => updateProject( idx, 'projectUrl', val ) }
						/>
						{ project.projectUrl && (
							<>
								<InputControl
									className="mt5"
									label={ __( 'Link Label', 'section-collection' ) }
									placeholder={ __( 'View Project', 'section-collection' ) }
									value={ project.projectUrlLabel }
									onChange={ ( val ) => updateProject( idx, 'projectUrlLabel', val ) }
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ project.projectUrlNewTab }
									onChange={ ( val ) => updateProject( idx, 'projectUrlNewTab', val ) }
								/>
							</>
						) }

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Case Study Link', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Case Study URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ project.caseStudyUrl }
							onChange={ ( val ) => updateProject( idx, 'caseStudyUrl', val ) }
						/>
						{ project.caseStudyUrl && (
							<>
								<InputControl
									className="mt5"
									label={ __( 'Case Study Label', 'section-collection' ) }
									placeholder={ __( 'Read Case Study', 'section-collection' ) }
									value={ project.caseStudyUrlLabel }
									onChange={ ( val ) => updateProject( idx, 'caseStudyUrlLabel', val ) }
								/>
								<ToggleControl
									className="mt5"
									label={ __( 'Open in new tab', 'section-collection' ) }
									checked={ project.caseStudyUrlNewTab }
									onChange={ ( val ) => updateProject( idx, 'caseStudyUrlNewTab', val ) }
								/>
							</>
						) }

						{ /* Style-specific flags */ }
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Flags', 'section-collection' ) }
						</p>
						<ToggleControl
							label={ __( 'Featured Project', 'section-collection' ) }
							checked={ project.isFeatured }
							onChange={ ( val ) => updateProject( idx, 'isFeatured', val ) }
						/>
						<p style={ { fontSize: '11px', color: '#9ca3af', marginTop: '2px' } }>
							{ __( 'Style 5: the first featured project becomes the large hero card. Style 1 & 3: shows a "Featured" badge chip on the image.', 'section-collection' ) }
						</p>
						<InputControl
							className="mt10"
							label={ __( 'Per-Project Accent Colour', 'section-collection' ) }
							type="color"
							value={ project.accentColor || '#6366f1' }
							onChange={ ( val ) => updateProject( idx, 'accentColor', val ) }
						/>

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeProject( idx ) }
						>
							{ __( 'Remove Project', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addProject }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Project', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Filter Settings */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Category Filter', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Category Filter', 'section-collection' ) }
					checked={ elements?.isCategoryFilter !== false && filter?.enabled !== false }
					onChange={ ( val ) => {
						setAttributes( {
							elements: updateData( elements, val, 'isCategoryFilter' ),
							filter:   updateData( filter,   val, 'enabled' ),
						} );
					} }
				/>
				<InputControl
					className="mt5"
					label={ __( '"All" Button Label', 'section-collection' ) }
					placeholder={ __( 'All', 'section-collection' ) }
					value={ filter?.allLabel }
					onChange={ ( val ) =>
						setAttributes( { filter: updateData( filter, val, 'allLabel' ) } )
					}
				/>
				{ theme === 'style-4' && (
					<p style={ { fontSize: '11px', color: '#9ca3af', marginTop: '6px' } }>
						{ __( 'Style 4 uses a horizontal underline tab row instead of pill buttons.', 'section-collection' ) }
					</p>
				) }
			</PanelBody>

			{ /* Display Toggles */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Display Options', 'section-collection' ) }
				initialOpen={ false }
			>
				<ToggleControl
					label={ __( 'Show Client Name', 'section-collection' ) }
					checked={ elements?.isClient !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isClient' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Year', 'section-collection' ) }
					checked={ elements?.isYear !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isYear' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Tag Chips', 'section-collection' ) }
					checked={ elements?.isTags !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isTags' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Description', 'section-collection' ) }
					checked={ elements?.isDescription !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isDescription' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Project Link', 'section-collection' ) }
					checked={ elements?.isProjectLink !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isProjectLink' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show Case Study Link', 'section-collection' ) }
					checked={ elements?.isCaseStudyLink !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isCaseStudyLink' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Show "Featured" Badge', 'section-collection' ) }
					checked={ elements?.isFeaturedBadge !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isFeaturedBadge' ) } )
					}
				/>
				<ToggleControl
					className="mt5"
					label={ __( 'Hover Overlay on Cards (Styles 1, 3)', 'section-collection' ) }
					checked={ elements?.isHoverOverlay !== false }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isHoverOverlay' ) } )
					}
				/>
			</PanelBody>

			{ /* Grid / Layout */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Grid & Layout', 'section-collection' ) }
				initialOpen={ false }
			>
				<InputControl
					label={ __( 'Container Max Width', 'section-collection' ) }
					placeholder={ __( '1280px', 'section-collection' ) }
					value={ wrapper?.maxWidth }
					onChange={ ( val ) =>
						setAttributes( { wrapper: updateData( wrapper, val, 'maxWidth' ) } )
					}
				/>

				{ ( theme === 'style-1' || theme === 'style-3' || theme === 'style-5' ) && (
					<>
						<SelectControl
							className="mt10"
							label={ __( 'Desktop Columns', 'section-collection' ) }
							value={ grid?.columns?.desktop || 3 }
							options={ columnOptions }
							onChange={ ( val ) =>
								setAttributes( { grid: updateData( grid, Number( val ), 'columns', 'desktop' ) } )
							}
						/>
						<SelectControl
							className="mt5"
							label={ __( 'Tablet Columns', 'section-collection' ) }
							value={ grid?.columns?.tablet || 2 }
							options={ columnOptions }
							onChange={ ( val ) =>
								setAttributes( { grid: updateData( grid, Number( val ), 'columns', 'tablet' ) } )
							}
						/>
					</>
				) }

				<SelectControl
					className="mt10"
					label={ __( 'Image Aspect Ratio', 'section-collection' ) }
					value={ grid?.imageAspect || '4/3' }
					options={ imageAspectOptions }
					onChange={ ( val ) =>
						setAttributes( { grid: updateData( grid, val, 'imageAspect' ) } )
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

			{ /* Section CTA */ }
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
						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '12px', marginBottom: '8px' } }>
							{ __( 'Primary Button', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'View All Projects', 'section-collection' ) }
							value={ bottomCta?.btnOneLabel }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnOneLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'URL', 'section-collection' ) }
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

						<p style={ { fontSize: '11px', fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '16px', marginBottom: '8px' } }>
							{ __( 'Secondary Button (optional)', 'section-collection' ) }
						</p>
						<InputControl
							label={ __( 'Label', 'section-collection' ) }
							placeholder={ __( 'Get in Touch', 'section-collection' ) }
							value={ bottomCta?.btnTwoLabel }
							onChange={ ( val ) =>
								setAttributes( { bottomCta: updateData( bottomCta, val, 'btnTwoLabel' ) } )
							}
						/>
						<InputControl
							className="mt5"
							label={ __( 'URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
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
