import { RichText, useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import FeatureDetails from "../Common/feature-details/FeatureDetails";
import { updateData } from "../../utils/functions";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const { featureDetails } = attributes;
  const set = ( v, ...path ) => setAttributes({ featureDetails: updateData( featureDetails, v, ...path ) });

  // editor-only RichText fields (kept out of the front-end bundle)
  const edit = {
    heading: () => <RichText placeholder={__("Title…", "section-collection")} className="featureDetailsHeading" tagName="h4" value={featureDetails?.heading} onChange={(v) => set( v, "heading" )} />,
    description: () => <RichText placeholder={__("Description…", "section-collection")} className="featureDetailsDescription" tagName="p" value={featureDetails?.description} onChange={(v) => set( v, "description" )} />,
    button: () => <RichText placeholder={__("Button…", "section-collection")} tagName="span" value={featureDetails?.button?.text} onChange={(v) => set( v, "button", "text" )} />,
  };

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps({ draggable: false })}>
        <Style attributes={attributes} id={`block-${clientId}`} />
        <div className="featureDetailsMain">
          <FeatureDetails attributes={attributes} edit={edit} />
        </div>
      </div>
    </>
  );
};

export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
