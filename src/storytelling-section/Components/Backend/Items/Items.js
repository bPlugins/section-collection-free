import { InlineMediaUpload } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../utils/functions";
import { __ } from '@wordpress/i18n';
import { __experimentalInputControl as InputControl, TextareaControl  } from '@wordpress/components';
const Items = ({ attributes, setAttributes, index }) => {
  
  const { storyData } = attributes || [];
  return (
    <div>
      <InlineMediaUpload
        label={__("Photo", "section-collection")}
        placeholder={__("photo url...", "section-collection")}
        types={["photo"]}
        value={storyData[index]?.imageUrl}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "imageUrl"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Chapter", "section-collection")}
        placeholder={__("chapter...", "section-collection")}
        value={storyData[index]?.chapter}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "chapter"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={storyData[index]?.title}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "title"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={storyData[index]?.description}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "description"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Quote", "section-collection")}
        placeholder={__("quote...", "section-collection")}
        value={storyData[index]?.quote}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "quote"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Image Overlay Text", "section-collection")}
        placeholder={__("overlay...", "section-collection")}
        value={storyData[index]?.overlay}
        onChange={(value) =>
          setAttributes({
            storyData: updateData(storyData, value, index, "overlay"),
          })
        }
      />
      
    </div>
  )
}

export default Items
