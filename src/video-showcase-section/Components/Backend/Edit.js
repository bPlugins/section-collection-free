import { useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import VideoShowcaseSection from "../Common/VideoShowcaseSection";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  // const { purposeType } = attributes;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <VideoShowcaseSection {...{attributes, setAttributes}} isBackend={true} />
      </div>
    </>
  );
};
export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
