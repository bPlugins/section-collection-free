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
	contentAlignOptions,
	platformOptions,
	cardTypeOptions,
} from '../../../../utils/options';

const General = ( { attributes, setAttributes, device } ) => {
	const {
		themeStyle,
		content,
		elements,
		wrapper,
		layout,
		testimonials = [],
		reviewBadges = [],
		socialProofCounters = [],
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
		isReviewBadgeBar,
		isSocialProofCounter,
		isCta,
	} = elements || {};

	const theme = themeStyle?.theme || 'style-1';

	// ── Testimonial repeater helpers ──
	const updateTestimonial = ( idx, key, value ) => {
		const updated = produce( testimonials, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { testimonials: updated } );
	};

	const addTestimonial = () => {
		setAttributes( {
			testimonials: [
				...testimonials,
				{
					id:            genId( 'testimonial' ),
					cardType:      'quote',
					quote:         __( 'This product is amazing. Highly recommend it!', 'section-collection' ),
					authorName:    __( 'Jane Smith', 'section-collection' ),
					authorRole:    __( 'CEO', 'section-collection' ),
					authorCompany: __( 'Example Corp', 'section-collection' ),
					authorImage:   '',
					starRating:    5,
					platform:      'google',
					platformLabel: __( 'Google', 'section-collection' ),
					isVerified:    true,
					isFeatured:    false,
				},
			],
		} );
	};

	const removeTestimonial = ( idx ) => {
		setAttributes( { testimonials: testimonials.filter( ( _, i ) => i !== idx ) } );
	};

	// ── Review Badge repeater helpers ──
	const updateReviewBadge = ( idx, key, value ) => {
		const updated = produce( reviewBadges, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { reviewBadges: updated } );
	};

	const addReviewBadge = () => {
		setAttributes( {
			reviewBadges: [
				...reviewBadges,
				{
					id:          genId( 'rb' ),
					platform:    __( 'G2', 'section-collection' ),
					score:       '4.9',
					reviewCount: '1,000',
					outOf:       '5',
				},
			],
		} );
	};

	const removeReviewBadge = ( idx ) => {
		setAttributes( { reviewBadges: reviewBadges.filter( ( _, i ) => i !== idx ) } );
	};

	// ── Social Proof Counter helpers ──
	const updateCounter = ( idx, key, value ) => {
		const updated = produce( socialProofCounters, draft => {
			draft[ idx ][ key ] = value;
		} );
		setAttributes( { socialProofCounters: updated } );
	};

	const addCounter = () => {
		setAttributes( {
			socialProofCounters: [
				...socialProofCounters,
				{
					id:    genId( 'counter' ),
					value: '10,000+',
					label: __( 'happy customers', 'section-collection' ),
				},
			],
		} );
	};

	const removeCounter = ( idx ) => {
		setAttributes( { socialProofCounters: socialProofCounters.filter( ( _, i ) => i !== idx ) } );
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
						placeholder={ __( 'Wall of Love', 'section-collection' ) }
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
						placeholder={ __( 'Loved by thousands of customers', 'section-collection' ) }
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
						placeholder={ __( "Don't take our word for it — see what our customers say.", 'section-collection' ) }
						value={ subtitle }
						onChange={ ( val ) =>
							setAttributes( { content: updateData( content, val, 'subtitle' ) } )
						}
						rows={ 2 }
					/>
				) }

				<ToggleControl
					className="mt10"
					label={ __( 'Show Review Badge Bar', 'section-collection' ) }
					checked={ isReviewBadgeBar }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isReviewBadgeBar' ) } )
					}
				/>

				<ToggleControl
					className="mt10"
					label={ __( 'Show Social Proof Counters', 'section-collection' ) }
					checked={ isSocialProofCounter }
					onChange={ ( val ) =>
						setAttributes( { elements: updateData( elements, val, 'isSocialProofCounter' ) } )
					}
				/>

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
							placeholder={ __( 'Read all reviews', 'section-collection' ) }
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
			</PanelBody>

			{ /* Testimonials repeater */ }
			<PanelBody
				className="bPlPanelBody"
				title={ __( 'Testimonials', 'section-collection' ) }
				initialOpen={ false }
			>
				{ testimonials.map( ( item, idx ) => (
					<PanelBody
						key={ item.id || idx }
						className="bPlPanelBody"
						title={ item.authorName
							? `${ item.authorName }${ item.authorCompany ? ` — ${ item.authorCompany }` : '' }`
							: `${ __( 'Card', 'section-collection' ) } ${ idx + 1 }` }
						initialOpen={ false }
					>
						<SelectControl
							label={ __( 'Card Type', 'section-collection' ) }
							value={ item.cardType || 'quote' }
							options={ cardTypeOptions }
							onChange={ ( val ) => updateTestimonial( idx, 'cardType', val ) }
						/>

						<TextareaControl
							className="mt10"
							label={ __( 'Quote / Summary', 'section-collection' ) }
							placeholder={ __( 'What the reviewer said…', 'section-collection' ) }
							value={ item.quote }
							onChange={ ( val ) => updateTestimonial( idx, 'quote', val ) }
							rows={ 3 }
						/>

						<InputControl
							className="mt5"
							label={ __( 'Author Name', 'section-collection' ) }
							placeholder={ __( 'Jane Smith', 'section-collection' ) }
							value={ item.authorName }
							onChange={ ( val ) => updateTestimonial( idx, 'authorName', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Author Role', 'section-collection' ) }
							placeholder={ __( 'CEO', 'section-collection' ) }
							value={ item.authorRole }
							onChange={ ( val ) => updateTestimonial( idx, 'authorRole', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Company', 'section-collection' ) }
							placeholder={ __( 'Acme Corp', 'section-collection' ) }
							value={ item.authorCompany }
							onChange={ ( val ) => updateTestimonial( idx, 'authorCompany', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Author Image URL', 'section-collection' ) }
							placeholder={ __( 'https://…', 'section-collection' ) }
							value={ item.authorImage }
							onChange={ ( val ) => updateTestimonial( idx, 'authorImage', val ) }
						/>

						<InputControl
							className="mt10"
							label={ __( 'Star Rating (0–5)', 'section-collection' ) }
							type="number"
							min={ 0 }
							max={ 5 }
							step={ 1 }
							value={ item.starRating }
							onChange={ ( val ) => updateTestimonial( idx, 'starRating', parseInt( val, 10 ) || 0 ) }
						/>

						<SelectControl
							className="mt10"
							label={ __( 'Review Platform', 'section-collection' ) }
							value={ item.platform || 'custom' }
							options={ platformOptions }
							onChange={ ( val ) => updateTestimonial( idx, 'platform', val ) }
						/>
						<InputControl
							className="mt5"
							label={ __( 'Platform Label', 'section-collection' ) }
							placeholder={ __( 'G2', 'section-collection' ) }
							value={ item.platformLabel }
							onChange={ ( val ) => updateTestimonial( idx, 'platformLabel', val ) }
						/>

						<ToggleControl
							className="mt10"
							label={ __( 'Verified Reviewer', 'section-collection' ) }
							checked={ item.isVerified }
							onChange={ ( val ) => updateTestimonial( idx, 'isVerified', val ) }
						/>
						<ToggleControl
							label={ __( 'Featured / Hero Card', 'section-collection' ) }
							checked={ item.isFeatured }
							onChange={ ( val ) => updateTestimonial( idx, 'isFeatured', val ) }
						/>

						<Button
							className="mt10"
							isDestructive
							variant="secondary"
							onClick={ () => removeTestimonial( idx ) }
						>
							{ __( 'Remove Card', 'section-collection' ) }
						</Button>
					</PanelBody>
				) ) }

				<Button
					className="mt10"
					variant="primary"
					onClick={ addTestimonial }
					style={ { width: '100%' } }
				>
					{ __( '+ Add Testimonial', 'section-collection' ) }
				</Button>
			</PanelBody>

			{ /* Review Badges repeater */ }
			{ ( isReviewBadgeBar || theme === 'style-4' ) && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Review Platform Badges', 'section-collection' ) }
					initialOpen={ false }
				>
					{ reviewBadges.map( ( badge, idx ) => (
						<PanelBody
							key={ badge.id || idx }
							className="bPlPanelBody"
							title={ badge.platform || `${ __( 'Badge', 'section-collection' ) } ${ idx + 1 }` }
							initialOpen={ false }
						>
							<InputControl
								label={ __( 'Platform Name', 'section-collection' ) }
								placeholder={ __( 'G2', 'section-collection' ) }
								value={ badge.platform }
								onChange={ ( val ) => updateReviewBadge( idx, 'platform', val ) }
							/>
							<InputControl
								className="mt5"
								label={ __( 'Score', 'section-collection' ) }
								placeholder={ __( '4.9', 'section-collection' ) }
								value={ badge.score }
								onChange={ ( val ) => updateReviewBadge( idx, 'score', val ) }
							/>
							<InputControl
								className="mt5"
								label={ __( 'Out Of (blank for non-numeric)', 'section-collection' ) }
								placeholder={ __( '5', 'section-collection' ) }
								value={ badge.outOf }
								onChange={ ( val ) => updateReviewBadge( idx, 'outOf', val ) }
							/>
							<InputControl
								className="mt5"
								label={ __( 'Review Count', 'section-collection' ) }
								placeholder={ __( '1,240', 'section-collection' ) }
								value={ badge.reviewCount }
								onChange={ ( val ) => updateReviewBadge( idx, 'reviewCount', val ) }
							/>
							<Button
								className="mt10"
								isDestructive
								variant="secondary"
								onClick={ () => removeReviewBadge( idx ) }
							>
								{ __( 'Remove Badge', 'section-collection' ) }
							</Button>
						</PanelBody>
					) ) }

					<Button
						className="mt10"
						variant="secondary"
						onClick={ addReviewBadge }
						style={ { width: '100%' } }
					>
						{ __( '+ Add Platform Badge', 'section-collection' ) }
					</Button>
				</PanelBody>
			) }

			{ /* Social Proof Counters repeater */ }
			{ isSocialProofCounter && (
				<PanelBody
					className="bPlPanelBody"
					title={ __( 'Social Proof Counters', 'section-collection' ) }
					initialOpen={ false }
				>
					{ socialProofCounters.map( ( counter, idx ) => (
						<div key={ counter.id || idx } style={ { display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' } }>
							<div style={ { flex: 1 } }>
								<InputControl
									label={ __( 'Value', 'section-collection' ) }
									placeholder={ __( '50,000+', 'section-collection' ) }
									value={ counter.value }
									onChange={ ( val ) => updateCounter( idx, 'value', val ) }
								/>
								<InputControl
									className="mt5"
									label={ __( 'Label', 'section-collection' ) }
									placeholder={ __( 'happy customers', 'section-collection' ) }
									value={ counter.label }
									onChange={ ( val ) => updateCounter( idx, 'label', val ) }
								/>
							</div>
							<Button
								isDestructive
								variant="tertiary"
								onClick={ () => removeCounter( idx ) }
							>
								{ __( '✕', 'section-collection' ) }
							</Button>
						</div>
					) ) }

					<Button
						className="mt5"
						variant="secondary"
						onClick={ addCounter }
						style={ { width: '100%' } }
					>
						{ __( '+ Add Counter', 'section-collection' ) }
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

				<ToggleControl
					className="mt10"
					label={ __( 'Show Platform Chip', 'section-collection' ) }
					checked={ layout?.showPlatformChip !== false }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'showPlatformChip' ) } )
					}
				/>
				<ToggleControl
					label={ __( 'Show Star Rating', 'section-collection' ) }
					checked={ layout?.showStarRating !== false }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'showStarRating' ) } )
					}
				/>
				<ToggleControl
					label={ __( 'Show Verified Badge', 'section-collection' ) }
					checked={ layout?.showVerifiedBadge !== false }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'showVerifiedBadge' ) } )
					}
				/>
				<ToggleControl
					label={ __( 'Show Author Image', 'section-collection' ) }
					checked={ layout?.showAuthorImage !== false }
					onChange={ ( val ) =>
						setAttributes( { layout: updateData( layout, val, 'showAuthorImage' ) } )
					}
				/>

				{ theme === 'style-5' && (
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
