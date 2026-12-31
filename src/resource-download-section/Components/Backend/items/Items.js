import { __ } from "@wordpress/i18n";
import {
  __experimentalInputControl as InputControl,
  TextareaControl,
  FormToggle,
  Flex,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";
import {
  IconLibrary,
  InlineMediaUpload,
} from "../../../../../../bpl-tools/Components";
const Items = ({ attributes, setAttributes, index }) => {
  const { resourcesData } = attributes || [];
  return (
    <div>
      <IconLibrary
        label={__("Icon", "section-collection")}
        value={resourcesData[index]?.icon}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "icon"),
          })
        }
      />
      <InlineMediaUpload
        help="try"
        label={__("File", "section-collection")}
        placeholder={__("file...", "section-collection")}
        value={resourcesData[index]?.file}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "file"),
          })
        }
      />
      <p className="bpsc-resource-download-note">{ __( 'Note: File must hosted on same website', 'section-collection' ) }</p>
      <InputControl
        className="mt10"
        label={__("Title", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={resourcesData[index]?.title}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "title"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={resourcesData[index]?.description}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(
              resourcesData,
              value,
              index,
              "description",
            ),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Category", "section-collection")}
        placeholder={__("category...", "section-collection")}
        value={resourcesData[index]?.category}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "category"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Size", "section-collection")}
        placeholder={__("size...", "section-collection")}
        value={resourcesData[index]?.size}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "size"),
          })
        }
      />
      <InputControl
        className="mt10"
        label={__("Type", "section-collection")}
        placeholder={__("type...", "section-collection")}
        value={resourcesData[index]?.type}
        onChange={(value) =>
          setAttributes({
            resourcesData: updateData(resourcesData, value, index, "type"),
          })
        }
      />
      <Flex justify="start" align="center" gap={2}>
        <FormToggle
          checked={resourcesData[index]?.featured}
          onChange={() =>
            setAttributes({
              resourcesData: updateData(
                resourcesData,
                !resourcesData[index]?.featured,
                index,
                "featured",
              ),
            })
          }
        />
        <p className="mt10">{ __( 'Is Featured', 'section-collection' ) }</p>
      </Flex>
    </div>
  );
};

export default Items;
