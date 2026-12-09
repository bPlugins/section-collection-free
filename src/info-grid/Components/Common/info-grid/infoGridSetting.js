import {
  TextareaControl,
  TextControl,
  ToggleControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { InlineMediaUpload } from "../../../../../../bpl-tools/Components";

const infoGridSetting = (props) => {
  const { attributes, setAttributes, index } = props;
  const { infoGrid } = attributes;
  const item = infoGrid[index];

  return (
    <div>
      <TextareaControl
        rows={2}
        label={__("Title", "section-collection")}
        value={item?.title}
        onChange={(v) =>
          setAttributes({ infoGrid: updateData(infoGrid, v, index, "title") })
        }
      />

      <InlineMediaUpload
        label={__("Image", "section-collection")}
        value={item?.image}
        onChange={(v) =>
          setAttributes({ infoGrid: updateData(infoGrid, v, index, "image") })
        }
      />
      
      
      <TextControl    label={__("Title Link", "section-collection")} value={item?.link?.url}  onChange={(v) =>
          setAttributes({ infoGrid: updateData(infoGrid, v, index, "link","url") })
        }/>
        <ToggleControl label={__("Open link in a new tab", "section-collection")} checked={item?.link?.isOpenNewTab} 
        onChange={() =>
          setAttributes({ infoGrid: updateData(infoGrid, !item?.link?.isOpenNewTab, index, "link","isOpenNewTab") })
        } />

       <ToggleControl label={__("Corner light glow", "section-collection")} checked={item?.lightShape}
        onChange={() =>
          setAttributes({ infoGrid: updateData(infoGrid, !item?.lightShape, index, "lightShape") })
        } />

       <ToggleControl label={__("Bottom glow", "section-collection")} checked={item?.blurGlowEllipse}
        onChange={() =>
          setAttributes({ infoGrid: updateData(infoGrid, !item?.blurGlowEllipse, index, "blurGlowEllipse") })
        } />
    </div>
  );
};

export default infoGridSetting; 
