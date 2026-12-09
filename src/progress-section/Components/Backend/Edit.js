import { useBlockProps, RichText } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import ProgressDashboard from "../Common/ProgressDashboard";

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const isBackend = true;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <ProgressDashboard {...{attributes, setAttributes, isBackend}} RichTextComponent={RichText} />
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
