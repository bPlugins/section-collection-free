import { RichText, useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import FeatureOverviewSection from "../Common/FeatureOverviewSection";
import InnerContent from "./Compos/InnerContent";
import { updateData } from "../../utils/functions";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const blockProps = useBlockProps();
  const { featureItem } = attributes;
  const set = ( value, ...path ) => setAttributes({ featureItem: updateData( featureItem, value, ...path ) });

  // editor-only parts (RichText / InnerBlocks) — kept out of the front-end bundle
  const edit = {
    inner: () => <InnerContent />,
    title: () => (
      <RichText
        className="overview-title"
        tagName="h3"
        placeholder={__("Overview title…", "section-collection")}
        value={featureItem?.rightConts?.title}
        onChange={(v) => set( v, "rightConts", "title" )}
      />
    ),
    item: ( list, inx ) => (
      <RichText
        key={inx}
        tagName="li"
        placeholder={__("List item…", "section-collection")}
        value={list}
        onChange={(v) => set( v, "rightConts", "features", inx )}
      />
    ),
  };

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...blockProps}>
        <Style attributes={attributes} id={`block-${clientId}`} />
        <FeatureOverviewSection attributes={attributes} edit={edit} />
      </div>
    </>
  );
};
export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
