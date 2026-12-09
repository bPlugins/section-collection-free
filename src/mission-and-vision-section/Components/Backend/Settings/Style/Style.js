import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import {
  Background,
  ColorControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles, sectionHeader } = attributes;
  const { section, card } = styles || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Background", "section-collection")}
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
                    "color"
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
                    "color"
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
                    "typo"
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
          label={__("Card Background", "section-collection")}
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
              styles: updateData(
                styles,
                value,
                "card",
                "description",
                "color"
              ),
            })
          }
        />
        <Typography
          label={__("Card Description Typo", "section-collection")}
          value={card?.description?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "card",
                "description",
                "typo"
              ),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
