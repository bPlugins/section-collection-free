/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#save
 *
 * @return {Element} Element to render.
 */
export default function save( { attributes } ) {
	const { images, scrollSpeed, rowCount, gapSize, gapColor, pauseOnHover, rowHeights } = attributes;

	const blockProps = useBlockProps.save( {
		className: 'telex-masonry-carousel',
		'data-scroll-speed': scrollSpeed,
		'data-pause-on-hover': pauseOnHover,
		style: {
			backgroundColor: gapColor,
		}
	} );

	// Distribute images across rows
	const rows = Array.from({ length: rowCount }, () => []);
	images.forEach( ( image, index ) => {
		rows[ index % rowCount ].push( image );
	} );

	return (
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
							style={{ gap: `${gapSize}px` }}
						>
							{ row.map( ( image ) => (
								<div key={ image.id } className="telex-masonry-item">
									<img src={ image.url } alt={ image.alt } loading="lazy" />
								</div>
							) ) }
							{ row.map( ( image ) => (
								<div key={ `dup-${ image.id }` } className="telex-masonry-item" aria-hidden="true">
									<img src={ image.url } alt={ image.alt } loading="lazy" />
								</div>
							) ) }
						</div>
					</div>
				) ) }
			</div>
		</div>
	);
}