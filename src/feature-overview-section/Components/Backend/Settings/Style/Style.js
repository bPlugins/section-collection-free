import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import {
  Background,
  ColorControl,
  ColorsControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;
  const {
    sectionBg,
    featureItemsBg,
    featureItemsHovShadow,
    title,
    description,
    list,
    overviewBg,
    overviewTitle,
    overviewFeature,
    btnStyle,
  } = styles || {};
  

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Features Overview Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
          value={sectionBg}
          onChange={(value) =>
            setAttributes({ styles: updateData(styles, value, "sectionBg") })
          }
        />
        <Background
          label={__("Feature Item Background", "section-collection")}
          value={featureItemsBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "featureItemsBg"),
            })
          }
        />
        <ColorControl
          label={__("Hover Shadow Color", "section-collection")}
          value={featureItemsHovShadow}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "featureItemsHovShadow"),
            })
          }
        />

        <ColorControl
          label={__("Title Color", "section-collection")}
          value={title.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "color"),
            })
          }
        />
        <Typography
          label={__("Title Typo", "section-collection")}
          value={title.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "title", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Description Color", "section-collection")}
          value={description.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "color"),
            })
          }
        />
        <Typography
          label={__("Description Typo", "section-collection")}
          value={description.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "description", "typo"),
            })
          }
        />

        <ColorControl
          label={__("List Color", "section-collection")}
          value={list.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "list", "color"),
            })
          }
        />
        <Typography
          label={__("List Typo", "section-collection")}
          value={list.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "list", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Overview BG Color", "section-collection")}
          value={overviewBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "overviewBg"),
            })
          }
        />

        <ColorControl
          label={__("Overview Title Color", "section-collection")}
          value={overviewTitle.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "overviewTitle", "color"),
            })
          }
        />
        <Typography
          label={__("Overview Title Typo", "section-collection")}
          value={overviewTitle.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "overviewTitle", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Overview Feature Color", "section-collection")}
          value={overviewFeature.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "overviewFeature", "color"),
            })
          }
        />
        <Typography
          label={__("Overview Feature Typo", "section-collection")}
          value={overviewFeature.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "overviewFeature", "typo"),
            })
          }
        />

        <ColorsControl
          label={__("Button Colors", "section-collection")}
          value={btnStyle.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "btnStyle", "colors"),
            })
          }
        />
        <ColorsControl
          label={__("Button Hover Colors", "section-collection")}
          value={btnStyle.hovColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "btnStyle", "hovColors"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
