import { useBlockProps } from "@wordpress/block-editor";

import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import MultiTabTimelineSection from "../Common/MunlitTabTimelineSection";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId , device} = props;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <MultiTabTimelineSection{...{attributes, setAttributes}} />
      </div>
    </>
  );
};
export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
