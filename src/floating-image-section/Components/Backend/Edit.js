import { useBlockProps } from "@wordpress/block-editor";
import { withSelect } from "@wordpress/data";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import FloatingImageSection from "../Common/FloatingImageSection";
import InnerContent from "./Compos/InnerContent";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const blockProps = useBlockProps({ draggable: false });

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...blockProps}>
        <Style attributes={attributes} id={`block-${clientId}`} />
        <FloatingImageSection attributes={attributes} renderInner={() => <InnerContent />} />
      </div>
    </>
  );
};
export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
