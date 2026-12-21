import React from "react";
import { __ } from "@wordpress/i18n";
import {
  FormTokenField,
  __experimentalInputControl as InputControl,
  TextareaControl,
} from "@wordpress/components";
import { updateData } from "../../../utils/functions";
import { InlineMediaUpload } from "../../../../../../bpl-tools/Components";
const Items = ({
  attributes,
  setAttributes,
  // arrKey,
  index,
  // setActiveIndex = false
}) => {
  const { testimonials, selectedTheme } = attributes || [];
  return (
    <div>
      <InlineMediaUpload
        className="mt10"
        label={__("Profile Photo", "section-collection")}
        placeholder={__("photo url...", "section-collection")}
        types={["photo"]}
        value={testimonials[index]?.image}
        onChange={(value) =>
          setAttributes({
            testimonials: updateData(testimonials, value, index, "image"),
          })
        }
      />
      <InputControl
        label={__("Name", "section-collection")}
        placeholder={__("name...", "section-collection")}
        value={testimonials[index]?.name}
        //   onChange={v => updateSlides("heading",v)}
        onChange={(value) =>
          setAttributes({
            testimonials: updateData(testimonials, value, index, "name"),
          })
        }
      />
      <InputControl
        className="mt5"
        label={__("Designation", "section-collection")}
        placeholder={__("designation...", "section-collection")}
        value={testimonials[index]?.designation}
        onChange={(value) =>
          setAttributes({
            testimonials: updateData(testimonials, value, index, "designation"),
          })
        }
      />

      <TextareaControl
        className="mt5"
        label={__("Content", "section-collection")}
        placeholder={__("content...", "section-collection")}
        value={testimonials[index]?.content}
        onChange={(value) =>
          setAttributes({
            testimonials: updateData(testimonials, value, index, "content"),
          })
        }
      />

      {
        selectedTheme === "theme1" && <div className="bpsc-testimonial-tags"><FormTokenField
        label={__("tags", "section-collection")}
        placeholder={__("tags...", "section-collection")}
        value={testimonials[index]?.tags}
        onChange={(value) =>
          setAttributes({
            testimonials: updateData(testimonials, value, index, "tags"),
          })
        }
      /></div>
      }

      
    </div>
  );
};

export default Items;
