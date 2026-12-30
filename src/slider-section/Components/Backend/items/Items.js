import {
  __experimentalInputControl as InputControl,
  TextareaControl,
  Flex,
  FlexItem,
  FlexBlock,
  FormToggle
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { ColorControl, InlineMediaUpload } from "../../../../../../bpl-tools/Components";
const Items = ({ attributes, setAttributes, index }) => {
  const { slides } = attributes || [];
  return (
    <div>
      <InputControl
        label={__("Heading", "section-collection")}
        placeholder={__("title...", "section-collection")}
        value={slides[index]?.heading}
        onChange={(value) =>
          setAttributes({
            slides: updateData(slides, value, index, "heading"),
          })
        }
      />
      <TextareaControl
        className="mt10"
        label={__("Description", "section-collection")}
        placeholder={__("description...", "section-collection")}
        value={slides[index]?.content}
        onChange={(value) =>
          setAttributes({
            slides: updateData(slides, value, index, "content"),
          })
        }
      />

      <Flex>
        <FlexItem className="mt10">
          <p>{ __( 'Background Image', 'section-collection' ) }</p>{" "}
        </FlexItem>
        <FlexBlock>
          <FormToggle
            className="mt0"
            checked={slides[index].bgImgOn}
            onChange={() =>
              setAttributes({
                slides: updateData(
                  slides,
                  !slides[index].bgImgOn,
                  index,
                  "bgImgOn"
                ),
              })
            }
          />
        </FlexBlock>
      </Flex>

      {slides[index].bgImgOn ? (
        <>
          <InlineMediaUpload
            className="mt10"
            label={__("BG Image", "section-collection")}
            value={slides[index]?.image}
            onChange={(value) =>
              setAttributes({
                slides: updateData(slides, value, index, "image"),
              })
            }
          />
        </>
      ) : (
        <>
          <ColorControl
            label={__("BG Color", "section-collection")}
            value={slides[index]?.bgColor}
            onChange={(value) =>
              setAttributes({
                slides: updateData(slides, value, index, "bgColor"),
              })
            }
          />
        </>
      )}

      <Flex justify="start" align="center" gap={2}>
        <FormToggle
          checked={slides[index]?.button?.status}
          onChange={() =>
            setAttributes({
              slides: updateData(
                slides,
                !slides[index]?.button?.status,
                index,
                "button",
                "status"
              ),
            })
          }
        />
        <p className="mt10">{ __( 'Show Button', 'section-collection' ) }</p>
      </Flex>
      {slides[index]?.button?.status && (
        <>
          <InputControl
            label={__("Button Title", "section-collection")}
            placeholder={__("title...", "section-collection")}
            value={slides[index]?.button?.title}
            onChange={(value) =>
              setAttributes({
                slides: updateData(slides, value, index, "button", "title"),
              })
            }
          />
          <InputControl
            className="mt10"
            label={__("Button URL", "section-collection")}
            placeholder={__("url...", "section-collection")}
            value={slides[index]?.button?.url}
            onChange={(value) =>
              setAttributes({
                slides: updateData(slides, value, index, "button", "url"),
              })
            }
          />
        </>
      )}
    </div>
  );
};

export default Items;
