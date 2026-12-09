import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { Background, ColorControl, ColorsControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, sectionHeader } = attributes;
  const { section, card, others } = styles || {};



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Backgorund", "section-collection")}
          value={section?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "bg"),
            })
          }
        />
        {sectionHeader?.status && (
          <>
            <ColorControl
              label={__("Section Title Color", "section-collection")}
              value={section?.title?.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "title",
                    "color",
                  ),
                })
              }
            />
            <Typography
              label={__("Section Title Typo", "section-collection")}
              value={section?.title?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(styles, value, "section", "title", "typo"),
                })
              }
            />
            <ColorControl
              label={__("Section Description Color", "section-collection")}
              value={section?.description?.color}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "description",
                    "color",
                  ),
                })
              }
            />
            <Typography
              label={__("Section Description Typo", "section-collection")}
              value={section?.description?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "section",
                    "description",
                    "typo",
                  ),
                })
              }
            />
          </>
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Card Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={__("Card Backgorund", "section-collection")}
          value={card?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Card Title Color", "section-collection")}
          value={card?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "title", "color"),
            })
          }
        />
        <Typography
          label={__("Card Title Typo", "section-collection")}
          value={card?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Card Description Color", "section-collection")}
          value={card?.description?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "description", "color"),
            })
          }
        />
        <Typography
          label={__("Card Description Typo", "section-collection")}
          value={card?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "card", "description", "typo"),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Label and Handle Styles", "section-collection")}
        initialOpen={false}
      >
        <ColorsControl
          label={__("Label Colors", "section-collection")}
          value={others?.label?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "others", "label", "colors"),
            })
          }
        />
        <Typography
          label={__("Label Typo", "section-collection")}
          value={others?.label?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "others", "label", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Handle Color", "section-collection")}
          value={others?.handle?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "others", "handle", "color"),
            })
          }
        />
        <ColorsControl
          label={__("Handle Knob Colors", "section-collection")}
          value={others?.handle?.knob}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "others", "handle", "knob"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
