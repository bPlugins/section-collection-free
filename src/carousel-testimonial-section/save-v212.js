/**
 * WordPress dependencies
 */
import { useBlockProps } from '@wordpress/block-editor';

/**
 * The save function defines the way in which the different attributes should
 * be combined into the final markup, which is then serialized by the block
 * editor into `post_content`.
 *
 * @return {Element} Element to render.
 */
/**
 * The save of 2.1.2 and earlier, kept for deprecated.js. It wrote rgba() colours and
 * aria-roledescription, which WordPress removes when a user without the unfiltered_html
 * capability (Author, Contributor, Editor on multisite) saves — the block then showed
 * "unexpected or invalid content" on reload. 2.1.3 saves markup WordPress keeps.
 */
export default function saveV212( { attributes } ) {
	const {
		testimonials,
		autoplay,
		speed,
		transition,
		showRating,
		showCompany,
		showNav,
		showProgress,
		textAlign,
		cardBgColor,
		cardBorderRadius,
		shadowIntensity,
		accentColor,
		textColor,
		nameColor,
		roleColor,
		companyColor,
		ratingColor,
		textItalic,
		textBold,
		sectionBorderRadius,
	} = attributes;

	const shadowVal = shadowIntensity * 8;
	const cardStyle = {
		background: cardBgColor,
		borderRadius: cardBorderRadius + 'px',
		boxShadow: `0 ${ shadowVal }px ${ shadowVal * 2 }px rgba(0,0,0,${ 0.04 * shadowIntensity })`,
		textAlign,
	};

	const containerStyle = {
		background: `linear-gradient(135deg, ${ accentColor }22 0%, ${ accentColor }08 100%)`,
		borderRadius: sectionBorderRadius + 'px',
	};

	const dataAttrs = {
		'data-autoplay': autoplay ? 'true' : 'false',
		'data-speed': speed,
		'data-transition': transition,
	};

	const blockProps = useBlockProps.save();
	const outerStyle = blockProps.style || {};

	// Extract padding from block supports and pass it to the carousel container
	const containerPadding = {};
	if ( outerStyle.paddingTop ) {
		containerPadding.paddingTop = outerStyle.paddingTop;
	}
	if ( outerStyle.paddingRight ) {
		containerPadding.paddingRight = outerStyle.paddingRight;
	}
	if ( outerStyle.paddingBottom ) {
		containerPadding.paddingBottom = outerStyle.paddingBottom;
	}
	if ( outerStyle.paddingLeft ) {
		containerPadding.paddingLeft = outerStyle.paddingLeft;
	}

	// Remove padding from outer wrapper so it doesn't double up
	const cleanedStyle = { ...outerStyle };
	delete cleanedStyle.paddingTop;
	delete cleanedStyle.paddingRight;
	delete cleanedStyle.paddingBottom;
	delete cleanedStyle.paddingLeft;

	const mergedContainerStyle = { ...containerStyle, ...containerPadding };

	return (
		<div { ...blockProps } style={ cleanedStyle }>
			<div className="ttc-carousel-container" style={ mergedContainerStyle } { ...dataAttrs } aria-roledescription="carousel" aria-label="Testimonials">
				<div className="ttc-track">
					{ testimonials.map( ( t, i ) => {
						const initials = t.name
							? t.name.split( ' ' ).map( ( w ) => w[ 0 ] ).join( '' ).toUpperCase().slice( 0, 2 )
							: '?';

						return (
              <div
                key={i}
                className={`ttc-card ${i === 0 ? "is-active" : ""}`}
                style={cardStyle}
                role="group"
                aria-roledescription="slide"
                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                data-index={i}
              >
                {t.tag && (
                  <span className="ttc-tag" style={{ background: accentColor }}>
                    {t.tag}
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
                  {t.text}
                </p>
                {showRating && (
                  <div
                    className="ttc-stars"
                    aria-label={`Rating: ${t.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className={`ttc-star ${
                          s <= t.rating ? "ttc-star--filled" : "ttc-star--empty"
                        }`}
                        style={
                          s <= t.rating ? { color: ratingColor } : undefined
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                )}
                <div className="ttc-author">
                  <div className="ttc-avatar">
                    {t.image ? (
                      <img src={t.image} alt={t.name} loading="lazy" />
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
                      {t.name}
                    </strong>
                    <span className="ttc-role" style={{ color: roleColor }}>
                      {t.role}
                    </span>
                    {showCompany && t.company && (
                      <span
                        className="ttc-company"
                        style={{ color: companyColor }}
                      >
                        {t.company}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
					} ) }
				</div>

				{ showNav && testimonials.length > 1 && (
					<div className="ttc-nav">
						<button
							type="button"
							className="ttc-nav-btn ttc-nav-prev"
							style={ { color: accentColor, borderColor: accentColor } }
							aria-label="Previous testimonial"
						>
							‹
						</button>
						<button
							type="button"
							className="ttc-nav-btn ttc-nav-next"
							style={ { color: accentColor, borderColor: accentColor } }
							aria-label="Next testimonial"
						>
							›
						</button>
					</div>
				) }

				{ showProgress && testimonials.length > 1 && (
					<div className="ttc-dots" role="tablist" aria-label="Testimonial navigation">
						{ testimonials.map( ( _, i ) => (
							<button
								type="button"
								key={ i }
								className={ `ttc-dot ${ i === 0 ? 'is-active' : '' }` }
								style={ i === 0 ? { background: accentColor } : {} }
								data-index={ i }
								data-accent={ accentColor }
								role="tab"
								aria-selected={ i === 0 ? 'true' : 'false' }
								aria-label={ `Go to testimonial ${ i + 1 }` }
							/>
						) ) }
					</div>
				) }
			</div>
		</div>
	);
}
