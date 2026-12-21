/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __, sprintf } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps, InspectorControls, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';

import { PanelBody, RangeControl, Button, TextControl, Placeholder, ToggleControl, ColorPicker } from '@wordpress/components';

import { useState } from '@wordpress/element';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { images, scrollSpeed, rowCount, gapSize, gapColor, pauseOnHover, rowHeights } = attributes;
	const [ editingImageId, setEditingImageId ] = useState( null );

	const onSelectImages = ( newImages ) => {
		const formattedImages = newImages.map( ( image ) => ( {
			id: image.id,
			url: image.url,
			alt: image.alt || '',
			width: image.width,
			height: image.height,
		} ) );
		setAttributes( { images: formattedImages } );
	};

	const updateImageAlt = ( imageId, newAlt ) => {
		const updatedImages = images.map( ( img ) =>
			img.id === imageId ? { ...img, alt: newAlt } : img
		);
		setAttributes( { images: updatedImages } );
	};

	const removeImage = ( imageId ) => {
		const updatedImages = images.filter( ( img ) => img.id !== imageId );
		setAttributes( { images: updatedImages } );
		setEditingImageId( null );
	};

	const updateRowHeight = ( rowIndex, newHeight ) => {
		const newHeights = [...rowHeights];
		newHeights[rowIndex] = newHeight;
		setAttributes( { rowHeights: newHeights } );
	};

	// Ensure rowHeights array matches rowCount
	const ensureRowHeights = ( count ) => {
		const defaultHeight = 200;
		const newHeights = [];
		for ( let i = 0; i < count; i++ ) {
			newHeights.push( rowHeights[i] || defaultHeight );
		}
		return newHeights;
	};

	// Update rowHeights when rowCount changes
	const updateRowCount = ( newCount ) => {
		const newHeights = ensureRowHeights( newCount );
		setAttributes( { rowCount: newCount, rowHeights: newHeights } );
	};

	// Distribute images across rows for masonry effect
	const distributeImages = () => {
		const rows = Array.from({ length: rowCount }, () => []);
		images.forEach( ( image, index ) => {
			rows[ index % rowCount ].push( image );
		} );
		return rows;
	};

	const blockProps = useBlockProps( {
		className: 'telex-masonry-carousel',
		'data-scroll-speed': scrollSpeed,
		'data-pause-on-hover': pauseOnHover,
		style: {
			backgroundColor: gapColor,
		}
	} );

	if ( images.length === 0 ) {
		return (
			<div { ...blockProps }>
				<Placeholder
					icon="images-alt2"
					label={ __( 'Masonry Image Carousel', 'section-collection' ) }
					instructions={ __(
						'Select multiple images to create an auto-scrolling masonry carousel.',
						'section-collection'
					) }
				>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectImages }
							allowedTypes={ [ 'image' ] }
							multiple
							gallery
							value={ images.map( ( img ) => img.id ) }
							render={ ( { open } ) => (
								<Button variant="primary" onClick={ open }>
									{ __( 'Select Images', 'section-collection' ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
				</Placeholder>
			</div>
		);
	}

	const rows = distributeImages();

	// Calculate animation duration based on speed
	const baseDuration = 60;
	const minDuration = 15;
	const duration = baseDuration - ((scrollSpeed - 1) * (baseDuration - minDuration) / 9);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Layout Settings', 'section-collection' ) }
					initialOpen={ true }
				>
					<RangeControl
						label={ __( 'Number of Rows', 'section-collection' ) }
						value={ rowCount }
						onChange={ updateRowCount }
						min={ 1 }
						max={ 6 }
						step={ 1 }
						help={ __(
							'Choose how many horizontal rows to display in the carousel.',
							'section-collection'
						) }
					/>

					<RangeControl
						label={ __( 'Gap Size (px)', 'section-collection' ) }
						value={ gapSize }
						onChange={ ( value ) => setAttributes( { gapSize: value } ) }
						min={ 0 }
						max={ 30 }
						step={ 1 }
						help={ __(
							'Space between images and rows.',
							'section-collection'
						) }
					/>

					<div className="bpsc-masonry-gap-color" style={{ marginBottom: '16px' }}>
						<label style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '11px', textTransform: 'uppercase' }}>
							{ __( 'Gap Color', 'section-collection' ) }
						</label>
						<ColorPicker
							color={ gapColor }
							onChangeComplete={ ( color ) => setAttributes( { gapColor: color.hex } ) }
							disableAlpha={ false }
						/>
					</div>
				</PanelBody>

				<PanelBody
					title={ __( 'Row Heights', 'section-collection' ) }
					initialOpen={ false }
				>
					<p style={{ marginBottom: '16px', fontSize: '13px', color: '#757575' }}>
						{ __( 'Customize the height of each row for the masonry effect.', 'section-collection' ) }
					</p>
					{ Array.from({ length: rowCount }).map( ( _, index ) => (
						<RangeControl
							key={ index }
							label={ sprintf( /* translators: %d: row number */ __( 'Row %d Height (px)', 'section-collection' ), index + 1 ) }
							value={ rowHeights[index] || 200 }
							onChange={ ( value ) => updateRowHeight( index, value ) }
							min={ 100 }
							max={ 500 }
							step={ 10 }
						/>
					) ) }
				</PanelBody>

				<PanelBody
					title={ __( 'Animation Settings', 'section-collection' ) }
					initialOpen={ false }
				>
					<RangeControl
						label={ __( 'Scroll Speed', 'section-collection' ) }
						value={ scrollSpeed }
						onChange={ ( value ) => setAttributes( { scrollSpeed: value } ) }
						min={ 1 }
						max={ 10 }
						step={ 1 }
						help={ __(
							'Control how fast the carousel scrolls. 1 is slowest, 10 is fastest.',
							'section-collection'
						) }
					/>

					<ToggleControl
						label={ __( 'Pause on Hover', 'section-collection' ) }
						checked={ pauseOnHover }
						onChange={ ( value ) => setAttributes( { pauseOnHover: value } ) }
						help={ __(
							'Pause the carousel animation when hovering over it.',
							'section-collection'
						) }
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Image Management', 'section-collection' ) }
					initialOpen={ false }
				>
					<div className="bpsc-telex-masonry-carousel-image-manager">
						<div style={ { marginBottom: '16px' } }>
							<MediaUploadCheck>
								<MediaUpload
									onSelect={ onSelectImages }
									allowedTypes={ [ 'image' ] }
									multiple
									gallery
									value={ images.map( ( img ) => img.id ) }
									render={ ( { open } ) => (
										<Button variant="secondary" onClick={ open } style={{ width: '100%' }}>
											{ __( 'Add / Replace Images', 'section-collection' ) }
										</Button>
									) }
								/>
							</MediaUploadCheck>
						</div>

						<p style={ { fontWeight: 600, marginBottom: '12px' } }>
							{ __( 'Images in Carousel', 'section-collection' ) } ({ images.length })
						</p>

						<div className="bpsc-telex-image-list">
							{ images.map( ( image ) => (
								<div key={ image.id } className="bpsc-telex-image-item">
									<div
										className="bpsc-telex-image-preview"
										style={ {
											backgroundImage: `url(${ image.url })`,
											cursor: 'pointer',
										} }
										onClick={ () =>
											setEditingImageId(
												editingImageId === image.id ? null : image.id
											)
										}
										role="button"
										tabIndex={ 0 }
										onKeyPress={ ( e ) => {
											if ( e.key === 'Enter' || e.key === ' ' ) {
												setEditingImageId(
													editingImageId === image.id ? null : image.id
												);
											}
										} }
										aria-label={ __( 'Click to edit image', 'section-collection' ) }
									/>
									{ editingImageId === image.id && (
										<div className="bpsc-telex-image-editor">
											<TextControl
												label={ __( 'Alt Text', 'section-collection' ) }
												value={ image.alt }
												onChange={ ( value ) => updateImageAlt( image.id, value ) }
												help={ __(
													'Describe this image for accessibility.',
													'section-collection'
												) }
											/>
											<Button
												variant="secondary"
												isDestructive
												onClick={ () => removeImage( image.id ) }
												style={ { marginTop: '8px', width: '100%' } }
											>
												{ __( 'Remove Image', 'section-collection' ) }
											</Button>
										</div>
									) }
								</div>
							) ) }
						</div>
					</div>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="telex-masonry-rows" style={{ gap: `${gapSize}px` }}>
					{ rows.map( ( row, rowIndex ) => (
						<div 
							key={ rowIndex } 
							className={ `telex-masonry-row telex-row-${ rowIndex + 1 }` }
							style={{ height: `${rowHeights[rowIndex] || 200}px` }}
						>
							<div 
								className="telex-masonry-track"
								style={ { 
									animationDuration: `${ duration }s`,
									gap: `${gapSize}px`
								} }
							>
								{ row.map( ( image ) => (
									<div key={ image.id } className="telex-masonry-item">
										<img src={ image.url } alt={ image.alt } />
									</div>
								) ) }
								{ row.map( ( image ) => (
									<div key={ `dup-${ image.id }` } className="telex-masonry-item" aria-hidden="true">
										<img src={ image.url } alt={ image.alt } />
									</div>
								) ) }
							</div>
						</div>
					) ) }
				</div>
			</div>
		</>
	);
}