import i18n from '../../../../utils/editorText';
import RichText, { inEditor, clean } from "../../../../utils/RichTextLite";
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import { safeHref, safeIcon } from '../../../../utils/security';

const FeatureThreeSection = ({ attributes, setAttributes }) => {
    const isEditor = inEditor();

    const { features } = attributes;

    return (
        <div className="main-container-three">
            <div className="sub-container">
                <div className="row-section">
                    <div className="col-sections">
                        <div className="bg-back">
                            <div className="section-row">
                                {features.map((feature, index) => (
                                    <div key={index} className="main-text-section">
                                        <div className="icon-button" >
                                            <div className='icon-svg' dangerouslySetInnerHTML={{ __html: safeIcon( feature.icon )}} />
                                        </div>


                                        {isEditor ? (
                                            <>
                                                <h6 className="heading-text">

                                                    <a
                                                        href={ safeHref( feature?.link || '#' ) }
                                                        className="link-text"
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
                                                <p className="decs-text-three">
                                                    <RichText
                                                        tagName="p"
                                                        value={feature?.description}
                                                        onChange={(v) => setAttributes({ features: updateData(features, v, index, "description") })}
                                                        placeholder={ i18n.__( 'Enter Description', 'section-collection' ) }
                                                        allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                                                    />
                                                </p>
                                            </>
                                        ) : (
                                            <>
                                                <h6 className="heading-text">
                                                    { feature?.link && feature.link !== '#' ? (
                                                        <a href={ safeHref( feature.link ) } target={feature.buttonNewTab ? "_blank" : undefined}
                                                            rel={feature.buttonNewTab ? "noopener noreferrer" : undefined} className="group-hover:text-primary link-text" dangerouslySetInnerHTML={{ __html: clean( feature?.title ) }} />
                                                    ) : (
                                                        <span className="group-hover:text-primary link-text" dangerouslySetInnerHTML={{ __html: clean( feature?.title ) }} />
                                                    ) }
                                                </h6>
                                                <p className="decs-text-three" dangerouslySetInnerHTML={{ __html: clean( feature?.description ) }} />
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
    );
};

export default FeatureThreeSection;



