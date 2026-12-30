import i18n from '../../../../utils/editorText';
import RichText, { inEditor, clean } from "../../../../utils/RichTextLite";
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import { safeHref, safeIcon } from '../../../../utils/security';


const FeatureFourSection = ({ attributes, setAttributes }) => {
    const isEditor = inEditor();
    const { features } = attributes;

    return (
        <>
            <div className="section-wrapper">
                <div className="feature-container">
                    <div className="feature-row">
                        <div className="feature-column">
                            <div className="feature-box">
                                <div className="feature-box-row">

                                    {features.map((feature, index) => (
                                      
                                        <div key={index}className="feature-item ">
                                            <div className="icon-wrapper" >
                                            <div className="badge-icon" dangerouslySetInnerHTML={{ __html: safeIcon( feature.icon )}} />
                                            </div>

                                            {isEditor ? (
                                                <>
                                                   <h6 className="feature-title">

                                                        <a
                                                            href={ safeHref( feature?.link || '#' ) }
                                                            className="feature-link"
                                                            target={isEditor ? "_self" : "_blank"} onClick={(e) => isEditor && e.preventDefault()}
                                                            rel="noopener noreferrer"
                                                        >
                                                            <RichText
                                                                value={feature?.title}
                                                                onChange={(v) => setAttributes({ features: updateData(features, v, index, "title") })}
                                                                placeholder={ i18n.__( 'Enter Title', 'section-collection' ) }
                                                                allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                                                            />
                                                        </a>
                                                    </h6>
                                                    <p className="feature-description">
                                                        <RichText
                                                            value={feature?.description}
                                                            onChange={(v) => setAttributes({ features: updateData(features, v, index, "description") })}
                                                            placeholder={ i18n.__( 'Enter Description', 'section-collection' ) }
                                                            allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                                                        />
                                                    </p>
                                                </>
                                            ) : (
                                                <>
                                                    <h6 className="feature-title">
                                                        { feature?.link && feature.link !== '#' ? (
                                                        <a href={ safeHref( feature.link ) } target={feature.buttonNewTab ? "_blank" : undefined}
                                                            rel={feature.buttonNewTab ? "noopener noreferrer" : undefined} className="feature-link" dangerouslySetInnerHTML={{ __html: clean( feature?.title ) }} />
                                                    ) : (
                                                        <span className="feature-link" dangerouslySetInnerHTML={{ __html: clean( feature?.title ) }} />
                                                    ) }
                                                    </h6>
                                                    <p className="feature-description" dangerouslySetInnerHTML={{ __html: clean( feature?.description ) }} />
                                                </>
                                            )}

                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default FeatureFourSection;