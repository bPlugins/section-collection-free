import {InlineMediaUpload } from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../utils/functions";
import {
  __experimentalInputControl as InputControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
const Items = ({ attributes, setAttributes, index }) => {
  const {sponsors} = attributes || [] 
  return (
    <div>
      <InputControl
        placeholder={__("name...", "section-collection")}
        label={__("Name", "section-collection")}
        value={sponsors[index]?.name}
        onChange={(value) =>
          setAttributes({
            sponsors: updateData(sponsors, value, index, "name"),
          })
        }
      />
      <InlineMediaUpload
        className="mt10"
        label={__("Logo", "section-collection")}
        value={sponsors[index]?.logo}
        onChange={(value) =>
          setAttributes({
            sponsors: updateData(sponsors, value, index, "logo"),
          })
        }
      />
      <InputControl
        className="mt10"
        placeholder="https://"
        label={__("Link (optional)", "section-collection")}
        value={sponsors[index]?.url}
        onChange={(value) =>
          setAttributes({
            sponsors: updateData(sponsors, value, index, "url"),
          })
        }
      />
    </div>
  );
};

export default Items
