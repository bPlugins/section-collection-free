import { useBlockProps } from "@wordpress/block-editor";

import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import FlipBox from "../Common/FlipBox";

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const isBackend = true;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <FlipBox {...{attributes, setAttributes, isBackend}} />
      </div>
    </>
  );
};

export default withSelect((select) => {
  const { getDeviceType } = select("core/editor");
  return {
    device: getDeviceType()?.toLowerCase(),
  };
})(Edit);
