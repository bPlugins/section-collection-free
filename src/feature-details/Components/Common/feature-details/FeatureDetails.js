import { sanitizeHTML } from '../../../../../../bpl-tools/utils/common';
import { safeHref, safeIcon } from '../../../../utils/security';

// 2.0.15: the front end imported the editor's RichText, which loaded the whole block editor for visitors (heavier
// pages and an error) — the editor passes its RichText fields in via `edit`; the image alt text was always "image"
// (the image is decorative next to the heading, so it is now empty); the button linked to "#" when no link was set —
// on the page it now shows only with a link; new Image Fit setting.

const Html = ( { tag: T = 'p', className, value } ) =>
	value ? <T className={ className } dangerouslySetInnerHTML={ { __html: sanitizeHTML( value ) } } /> : null;

const FeatureDetails = ( { attributes, edit } ) => {
	const { featureDetails } = attributes;
	const btn = featureDetails?.button || {};
	const link = String( btn.link || '' ).trim();
	const showBtn = featureDetails?.isButtonExist && ( edit || ( link && link !== '#' && btn.text ) );

	return (
		<div className="featureDetailsSectionWrapper">
			<div className="featureDetailsSection">
				<div className="featureDetailsSectionContainer">
					<div className="featureDetailsSectionContainerContent">
						<div className="featureDetailsSectionContainerContentText">
							{ edit ? edit.heading() : <Html tag="h4" className="featureDetailsHeading" value={ featureDetails?.heading } /> }
							{ edit ? edit.description() : <Html tag="p" className="featureDetailsDescription" value={ featureDetails?.description } /> }

							{ showBtn && (
								edit ? (
									<a className="featureDetailsButton">
										{ edit.button() }
										<span aria-hidden="true" dangerouslySetInnerHTML={ { __html: safeIcon( btn.logo ) } } />
									</a>
								) : (
									<a
										href={ safeHref( link ) }
										target={ btn.isOpenNewTab ? '_blank' : undefined }
										rel={ btn.isOpenNewTab ? 'noopener noreferrer' : undefined }
										className="featureDetailsButton"
									>
										<span dangerouslySetInnerHTML={ { __html: sanitizeHTML( btn.text ) } } />
										<span aria-hidden="true" dangerouslySetInnerHTML={ { __html: safeIcon( btn.logo ) } } />
									</a>
								)
							) }
						</div>
						{ featureDetails?.img && (
							<div className="featureDetailsSectionContainerContentImageContainer">
								<img
									src={ featureDetails.img }
									alt=""
									loading="lazy"
									decoding="async"
									className={ `featureDetailsSectionContainerContentImage${ featureDetails?.imageFit === 'cover' ? '' : ' is-contain' }` }
								/>
							</div>
						) }
					</div>
				</div>
			</div>
		</div>
	);
};

export default FeatureDetails;
