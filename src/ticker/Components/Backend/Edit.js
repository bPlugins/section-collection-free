import { useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import MarqueeText from "../marquee/MarqueeText";
import { getEditorDevice } from '../../../utils/editorDevice';


const Edit = (props) => {
  const { attributes, setAttributes, clientId ,device} = props;

  return (
    <>
      <Settings {...{ attributes, setAttributes,device,clientId}} />

      <div {...useBlockProps()}>
        <Style device={device} attributes={attributes} id={`block-${clientId}`} isBackend={true} />

    
       <div className="mainWrapper">
       <MarqueeText attributes={attributes} setAttributes={setAttributes} />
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
