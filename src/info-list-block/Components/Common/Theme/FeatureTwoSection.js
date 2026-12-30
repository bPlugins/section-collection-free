
import i18n from '../../../../utils/editorText';
import RichText, { inEditor } from "../../../../utils/RichTextLite";
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import { safeIcon, cleanHtml } from '../../../../utils/security';


const FeatureTwoSection = ({ attributes, setAttributes }) => {
    const isEditor = inEditor();
    const { features } = attributes;

    return (
        <div className="main-section">
            <div className="main-container">
                <div className="row-container">
                    <div className="col-section">
                        <ul className="list-section">
                            {features.map((feature, index) => (
                                <li key={index}>
                                    <div className="d-flex">
                                        <div className="icon" dangerouslySetInnerHTML={{ __html: safeIcon( feature.icon )}} />
                                        <div className="text-section">

                                            {isEditor ? (
                                                <RichText
                                                    className="text-heading"
                                                    tagName="p"
                                                    value={feature?.title}
                                                    onChange={(v) => setAttributes({ features: updateData(features, v, index, "title") })}
                                                    placeholder={ i18n.__( 'Enter Description', 'section-collection' ) }
                                                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                                                />
                                            ) : (
                                                <p className="text-heading" dangerouslySetInnerHTML={{ __html: cleanHtml( feature?.title ) }} />
                                            )}


                                            {isEditor ? (
                                                <RichText
                                                    className="text-dec"
                                                    value={feature?.description}
                                                    onChange={(v) => setAttributes({ features: updateData(features, v, index, "description") })}
                                                    placeholder={ i18n.__( 'Enter Your Name', 'section-collection' ) }
                                                    allowedFormats={['core/bold', 'core/italic', 'core/link', 'core/text-color']}
                                                />
                                            ) : (

                                                <span className="text-dec" dangerouslySetInnerHTML={{ __html: cleanHtml( feature?.description ) }} />
                                            )}

                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FeatureTwoSection;

