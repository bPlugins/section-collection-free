/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	PanelRow,
	ToggleControl,
	RangeControl,
	SelectControl,
	TextControl,
	TextareaControl,
	Button,
	ButtonGroup,
	ColorPicker,
	ToolbarGroup,
	ToolbarButton,
	Placeholder,
	__experimentalDivider as Divider,
} from '@wordpress/components';
import { useState } from '@wordpress/element';

import { cssColor, cssValue } from '../utils/cssSafe';
import './editor.scss';

const DEFAULT_TESTIMONIAL = {
	name: '',
	role: '',
	company: '',
	image: '',
	rating: 5,
	text: '',
	tag: '',
};

function StarRating( { rating, color } ) {
	const stars = [];
	for ( let i = 1; i <= 5; i++ ) {
		stars.push(
			<span key={ i } className={ `ttc-star ${ i <= rating ? 'ttc-star--filled' : 'ttc-star--empty' }` } style={ i <= rating && color ? { color } : undefined }>
				★
			</span>
		);
	}
	return <div className="ttc-stars">{ stars }</div>;
}

function TestimonialCard( { testimonial, attributes } ) {
	const { showRating, showCompany, textAlign, cardBgColor, cardBorderRadius, shadowIntensity, textColor, nameColor, roleColor, companyColor, ratingColor, textItalic, textBold } = attributes;
	const accentColor = cssColor( attributes.accentColor );
	const shadowVal = shadowIntensity * 8;
	const cardStyle = {
		background: cssValue( cardBgColor ),
		borderRadius: cardBorderRadius + 'px',
		boxShadow: `0 ${ shadowVal }px ${ shadowVal * 2 }px rgba(0,0,0,${ 0.04 * shadowIntensity })`,
		textAlign,
	};

	const initials = testimonial.name
		? testimonial.name.split( ' ' ).map( ( w ) => w[ 0 ] ).join( '' ).toUpperCase().slice( 0, 2 )
		: '?';

	return (
    <div className="ttc-card" style={cardStyle}>
      {testimonial.tag && (
        <span className="ttc-tag" style={{ background: accentColor }}>
          {testimonial.tag}
        </span>
      )}
      <div className="ttc-quote-icon" style={{ color: accentColor }}>
        &ldquo;
      </div>
      <p
        className="ttc-text"
        style={{
          color: textColor,
          fontStyle: textItalic ? "italic" : "normal",
          fontWeight: textBold ? "700" : "400",
        }}
      >
        {testimonial.text ||
          __("Testimonial text…", "section-collection")}
      </p>
      {showRating && (
        <StarRating rating={testimonial.rating} color={ratingColor} />
      )}
      <div className="ttc-author">
        <div className="ttc-avatar">
          {testimonial.image ? (
            <img src={testimonial.image} alt={testimonial.name} />
          ) : (
            <span
              className="ttc-avatar-placeholder"
              style={{ background: accentColor }}
            >
              {initials}
            </span>
          )}
        </div>
        <div className="ttc-author-info">
          <strong className="ttc-name" style={{ color: nameColor }}>
            {testimonial.name || __("Name", "section-collection")}
          </strong>
          <span className="ttc-role" style={{ color: roleColor }}>
            {testimonial.role || __("Role", "section-collection")}
          </span>
          {showCompany && testimonial.company && (
            <span className="ttc-company" style={{ color: companyColor }}>
              {testimonial.company}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Edit( { attributes, setAttributes } ) {
	const { testimonials, autoplay, speed, transition, showRating, showCompany, showNav, showProgress, textAlign, cardBgColor, cardBorderRadius, shadowIntensity, accentColor, textColor, nameColor, roleColor, companyColor, ratingColor, textItalic, textBold, sectionBorderRadius } = attributes;
	const [ previewMode, setPreviewMode ] = useState( false );
	const [ previewIndex, setPreviewIndex ] = useState( 0 );
	const [ editingIndex, setEditingIndex ] = useState( 0 );
	const blockProps = useBlockProps( { className: 'bpsc-ttc-editor-wrapper' } );

	// Move padding from the outer wrapper to the carousel container
	const outerStyle = blockProps.style || {};
	const containerPadding = {};
	const cleanedOuterStyle = { ...outerStyle };
	[ 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft' ].forEach( ( key ) => {
		if ( cleanedOuterStyle[ key ] ) {
			containerPadding[ key ] = cleanedOuterStyle[ key ];
			delete cleanedOuterStyle[ key ];
		}
	} );
	blockProps.style = cleanedOuterStyle;

	const updateTestimonial = ( index, key, value ) => {
		const updated = [ ...testimonials ];
		updated[ index ] = { ...updated[ index ], [ key ]: value };
		setAttributes( { testimonials: updated } );
	};

	const addTestimonial = () => {
		const updated = [ ...testimonials, { ...DEFAULT_TESTIMONIAL } ];
		setAttributes( { testimonials: updated } );
		setEditingIndex( updated.length - 1 );
	};

	const removeTestimonial = ( index ) => {
		if ( testimonials.length <= 1 ) {
			return;
		}
		const updated = testimonials.filter( ( _, i ) => i !== index );
		setAttributes( { testimonials: updated } );
		if ( editingIndex >= updated.length ) {
			setEditingIndex( Math.max( 0, updated.length - 1 ) );
		}
		if ( previewIndex >= updated.length ) {
			setPreviewIndex( 0 );
		}
	};

	const moveTestimonial = ( from, to ) => {
		if ( to < 0 || to >= testimonials.length ) {
			return;
		}
		const updated = [ ...testimonials ];
		const item = updated.splice( from, 1 )[ 0 ];
		updated.splice( to, 0, item );
		setAttributes( { testimonials: updated } );
		setEditingIndex( to );
	};

	const current = testimonials[ editingIndex ] || DEFAULT_TESTIMONIAL;
	const previewItem = testimonials[ previewIndex ] || testimonials[ 0 ];

	return (
		<div { ...blockProps }>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="visibility"
						label={ __( 'Toggle Preview', 'section-collection' ) }
						isPressed={ previewMode }
						onClick={ () => setPreviewMode( ! previewMode ) }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Carousel Settings', 'section-collection' ) } initialOpen={ true }>
					<ToggleControl
						label={ __( 'Autoplay', 'section-collection' ) }
						checked={ autoplay }
						onChange={ ( val ) => setAttributes( { autoplay: val } ) }
					/>
					{ autoplay && (
						<RangeControl
							label={ __( 'Autoplay Speed (seconds)', 'section-collection' ) }
							value={ speed }
							onChange={ ( val ) => setAttributes( { speed: val } ) }
							min={ 1 }
							max={ 15 }
						/>
					) }
					<SelectControl
						label={ __( 'Transition Type', 'section-collection' ) }
						value={ transition }
						options={ [
							{ label: __( 'Fade', 'section-collection' ), value: 'fade' },
							{ label: __( 'Slide', 'section-collection' ), value: 'slide' },
						] }
						onChange={ ( val ) => setAttributes( { transition: val } ) }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Visibility', 'section-collection' ) } initialOpen={ false }>
					<ToggleControl
						label={ __( 'Show Rating', 'section-collection' ) }
						checked={ showRating }
						onChange={ ( val ) => setAttributes( { showRating: val } ) }
					/>
					<ToggleControl
						label={ __( 'Show Company', 'section-collection' ) }
						checked={ showCompany }
						onChange={ ( val ) => setAttributes( { showCompany: val } ) }
					/>
					<ToggleControl
						label={ __( 'Show Navigation Buttons', 'section-collection' ) }
						checked={ showNav }
						onChange={ ( val ) => setAttributes( { showNav: val } ) }
					/>
					<ToggleControl
						label={ __( 'Show Progress Dots', 'section-collection' ) }
						checked={ showProgress }
						onChange={ ( val ) => setAttributes( { showProgress: val } ) }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Card Style', 'section-collection' ) } initialOpen={ false }>
					<SelectControl
						label={ __( 'Text Alignment', 'section-collection' ) }
						value={ textAlign }
						options={ [
							{ label: __( 'Center', 'section-collection' ), value: 'center' },
							{ label: __( 'Left', 'section-collection' ), value: 'left' },
						] }
						onChange={ ( val ) => setAttributes( { textAlign: val } ) }
					/>
					<RangeControl
						label={ __( 'Border Radius', 'section-collection' ) }
						value={ cardBorderRadius }
						onChange={ ( val ) => setAttributes( { cardBorderRadius: val } ) }
						min={ 0 }
						max={ 50 }
					/>
					<RangeControl
						label={ __( 'Shadow Intensity', 'section-collection' ) }
						value={ shadowIntensity }
						onChange={ ( val ) => setAttributes( { shadowIntensity: val } ) }
						min={ 0 }
						max={ 5 }
					/>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Card Background', 'section-collection' ) }</p>
							<ColorPicker
								color={ cardBgColor }
								onChangeComplete={ ( val ) => setAttributes( { cardBgColor: val.hex } ) }
							/>
						</div>
					</PanelRow>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Accent Color', 'section-collection' ) }</p>
							<ColorPicker
								color={ accentColor }
								onChangeComplete={ ( val ) => setAttributes( { accentColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
				</PanelBody>
				<PanelBody title={ __( 'Section Style', 'section-collection' ) } initialOpen={ false }>
					<RangeControl
						label={ __( 'Section Border Radius', 'section-collection' ) }
						value={ sectionBorderRadius }
						onChange={ ( val ) => setAttributes( { sectionBorderRadius: val } ) }
						min={ 0 }
						max={ 60 }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Text Colors', 'section-collection' ) } initialOpen={ false }>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Testimonial Text', 'section-collection' ) }</p>
							<ColorPicker
								color={ textColor }
								onChangeComplete={ ( val ) => setAttributes( { textColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Name', 'section-collection' ) }</p>
							<ColorPicker
								color={ nameColor }
								onChangeComplete={ ( val ) => setAttributes( { nameColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Role', 'section-collection' ) }</p>
							<ColorPicker
								color={ roleColor }
								onChangeComplete={ ( val ) => setAttributes( { roleColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Company', 'section-collection' ) }</p>
							<ColorPicker
								color={ companyColor }
								onChangeComplete={ ( val ) => setAttributes( { companyColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
				</PanelBody>
				<PanelBody title={ __( 'Testimonial Text Style', 'section-collection' ) } initialOpen={ false }>
					<ToggleControl
						label={ __( 'Italic', 'section-collection' ) }
						checked={ textItalic }
						onChange={ ( val ) => setAttributes( { textItalic: val } ) }
					/>
					<ToggleControl
						label={ __( 'Bold', 'section-collection' ) }
						checked={ textBold }
						onChange={ ( val ) => setAttributes( { textBold: val } ) }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Rating Style', 'section-collection' ) } initialOpen={ false }>
					<PanelRow>
						<div>
							<p style={ { marginBottom: '8px' } }>{ __( 'Star Color', 'section-collection' ) }</p>
							<ColorPicker
								color={ ratingColor }
								onChangeComplete={ ( val ) => setAttributes( { ratingColor: val.hex } ) }
								disableAlpha
							/>
						</div>
					</PanelRow>
				</PanelBody>

				<PanelBody title={ __( 'Testimonials', 'section-collection' ) } initialOpen={ true }>
					<div className="bpsc-ttc-testimonial-list">
						{ testimonials.map( ( t, i ) => (
							<div key={ i } className={ `bpsc-ttc-testimonial-item ${ i === editingIndex ? 'is-active' : '' }` }>
								<Button
									variant={ i === editingIndex ? 'primary' : 'secondary' }
									onClick={ () => setEditingIndex( i ) }
									isSmall
									style={ { flex: 1 } }
								>
									{ t.name || __( 'Testimonial', 'section-collection' ) + ' ' + ( i + 1 ) }
								</Button>
								<ButtonGroup>
									<Button
										icon="arrow-up-alt2"
										label={ __( 'Move Up', 'section-collection' ) }
										onClick={ () => moveTestimonial( i, i - 1 ) }
										disabled={ i === 0 }
										isSmall
									/>
									<Button
										icon="arrow-down-alt2"
										label={ __( 'Move Down', 'section-collection' ) }
										onClick={ () => moveTestimonial( i, i + 1 ) }
										disabled={ i === testimonials.length - 1 }
										isSmall
									/>
									<Button
										icon="trash"
										label={ __( 'Remove', 'section-collection' ) }
										onClick={ () => removeTestimonial( i ) }
										isDestructive
										isSmall
										disabled={ testimonials.length <= 1 }
									/>
								</ButtonGroup>
							</div>
						) ) }
					</div>
					<Button variant="primary" onClick={ addTestimonial } style={ { marginTop: '12px' } }>
						{ __( '+ Add Testimonial', 'section-collection' ) }
					</Button>

					{ typeof Divider !== 'undefined' && <Divider /> }

					<div className="bpsc-ttc-edit-fields" style={ { marginTop: '16px' } }>
						<p><strong>{ __( 'Editing:', 'section-collection' ) } { current.name || __( 'Testimonial', 'section-collection' ) + ' ' + ( editingIndex + 1 ) }</strong></p>
						<TextControl
							label={ __( 'Name', 'section-collection' ) }
							value={ current.name }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'name', val ) }
						/>
						<TextControl
							label={ __( 'Role / Position', 'section-collection' ) }
							value={ current.role }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'role', val ) }
						/>
						<TextControl
							label={ __( 'Company', 'section-collection' ) }
							value={ current.company }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'company', val ) }
						/>
						<TextareaControl
							label={ __( 'Testimonial Text', 'section-collection' ) }
							value={ current.text }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'text', val ) }
							rows={ 4 }
						/>
						<TextControl
							label={ __( 'Highlight Tag', 'section-collection' ) }
							value={ current.tag }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'tag', val ) }
							help={ __( 'e.g. "Top Client", "Verified", "Featured"', 'section-collection' ) }
						/>
						<RangeControl
							label={ __( 'Rating', 'section-collection' ) }
							value={ current.rating }
							onChange={ ( val ) => updateTestimonial( editingIndex, 'rating', val ) }
							min={ 1 }
							max={ 5 }
						/>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={ ( media ) => updateTestimonial( editingIndex, 'image', media.url ) }
								allowedTypes={ [ 'image' ] }
								value={ undefined }
								render={ ( { open } ) => (
									<div style={ { marginBottom: '12px' } }>
										{ current.image && (
											<div style={ { marginBottom: '8px' } }>
												<img src={ current.image } alt="" style={ { width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' } } />
											</div>
										) }
										<Button variant="secondary" onClick={ open }>
											{ current.image ? __( 'Replace Image', 'section-collection' ) : __( 'Upload Image', 'section-collection' ) }
										</Button>
										{ current.image && (
											<Button
												isDestructive
												isSmall
												onClick={ () => updateTestimonial( editingIndex, 'image', '' ) }
												style={ { marginLeft: '8px' } }
											>
												{ __( 'Remove', 'section-collection' ) }
											</Button>
										) }
									</div>
								) }
							/>
						</MediaUploadCheck>
					</div>
				</PanelBody>
			</InspectorControls>

			{ testimonials.length === 0 ? (
				<Placeholder
					icon="testimonial"
					label={ __( 'Testimonial Carousel', 'section-collection' ) }
					instructions={ __( 'Add your first testimonial to get started.', 'section-collection' ) }
				>
					<Button variant="primary" onClick={ addTestimonial }>
						{ __( '+ Add Testimonial', 'section-collection' ) }
					</Button>
				</Placeholder>
			) : (
				<div className="bpsc-ttc-preview-area">
					<div className="ttc-carousel-container" style={ { background: 'linear-gradient(135deg, ' + cssColor( accentColor ) + '22 0%, ' + cssColor( accentColor ) + '08 100%)', borderRadius: sectionBorderRadius + 'px', ...containerPadding } }>
						{ previewMode ? (
							<>
								<TestimonialCard testimonial={ previewItem } attributes={ attributes } />
								{ showNav && testimonials.length > 1 && (
									<div className="ttc-nav">
										<button
											type="button"
											className="ttc-nav-btn"
											style={ { color: accentColor, borderColor: accentColor } }
											onClick={ () => setPreviewIndex( ( previewIndex - 1 + testimonials.length ) % testimonials.length ) }
											aria-label={ __( 'Previous testimonial', 'section-collection' ) }
										>
											‹
										</button>
										<button
											type="button"
											className="ttc-nav-btn"
											style={ { color: accentColor, borderColor: accentColor } }
											onClick={ () => setPreviewIndex( ( previewIndex + 1 ) % testimonials.length ) }
											aria-label={ __( 'Next testimonial', 'section-collection' ) }
										>
											›
										</button>
									</div>
								) }
								{ showProgress && testimonials.length > 1 && (
									<div className="ttc-dots">
										{ testimonials.map( ( _, i ) => (
											<button
												type="button"
												key={ i }
												className={ `ttc-dot ${ i === previewIndex ? 'is-active' : '' }` }
												style={ i === previewIndex ? { background: cssColor( accentColor ) } : {} }
												onClick={ () => setPreviewIndex( i ) }
												aria-label={ __( 'Go to testimonial', 'section-collection' ) + ' ' + ( i + 1 ) }
											/>
										) ) }
									</div>
								) }
							</>
						) : (
							<>
								<TestimonialCard testimonial={ current } attributes={ attributes } />
								<p className="bpsc-ttc-edit-hint" style={ { color: accentColor } }>
									{ __( 'Editing mode — use the toolbar preview button to see carousel navigation.', 'section-collection' ) }
								</p>
							</>
						) }
					</div>
				</div>
			) }
		</div>
	);
}
