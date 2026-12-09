import { RichText, useBlockProps } from "@wordpress/block-editor";

import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import SliderSection from "../Common/SliderSection";
import { updateData } from "../../../../../bpl-tools/utils/functions";

const Edit = (props) => {
  const { attributes, setAttributes, clientId } = props;
  const { slides } = attributes;

  return (
    <>
      <Settings {...{ attributes, setAttributes }} />

      <div {...useBlockProps()}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <SliderSection
          attributes={attributes}
          renderText={(slider, index) => (
            <>
              <RichText
                tagName="h2"
                className="slideHeading"
                value={slider.heading}
                onChange={(value) => setAttributes({ slides: updateData(slides, value, index, "heading") })}
              />
              <RichText
                tagName="p"
                className="slideText"
                value={slider.content}
                onChange={(value) => setAttributes({ slides: updateData(slides, value, index, "content") })}
              />
            </>
          )}
        />
      </div>
    </>
  );
};
export default Edit;
