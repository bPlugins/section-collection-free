import { RichText, useBlockProps } from "@wordpress/block-editor";
import { updateData } from "../../../../../bpl-tools/utils/functions";
import { withSelect } from "@wordpress/data";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import InfoGrid from "../Common/info-grid/InfoGrid";
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  // const { purposeType } = attributes;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps({ draggable: false })}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <InfoGrid
          attributes={attributes}
          renderTitle={(info, index) => (
            <RichText
              className="infoGridTitle"
              tagName="h3"
              value={info?.title}
              onChange={(v) => setAttributes({ infoGrid: updateData(attributes.infoGrid, v, index, "title") })}
            />
          )}
        />
      </div>
    </>
  );
};
export default withSelect((select) => {
  return {
    device: getEditorDevice( select ),
  };
})(Edit);
