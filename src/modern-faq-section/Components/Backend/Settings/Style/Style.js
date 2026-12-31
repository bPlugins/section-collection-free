import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  FlexBlock,
  Flex,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import {
  Background,
  ColorControl,
  ColorsControl,
  Label,
  Typography
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes }) => {
  const { styles } = attributes;
  const { section, container } = styles || {};

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Modern FAQ Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={ __( 'Section Background', 'section-collection' ) }
          value={section?.background}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "section", "background"),
            })
          }
        />
      </PanelBody>
      {/* ============= upper part =========== */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Upper Part Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={ __( 'Background', 'section-collection' ) }
          value={container?.upperBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "upperBg"),
            })
          }
        />
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={container?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "title", "color"),
            })
          }
        />
        <Typography
          label={__("Title Typography", "section-collection")}
          value={container?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Sub Title Color", "section-collection")}
          value={container?.subTitle?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "subTitle",
                "color"
              ),
            })
          }
        />
        <Typography
          label={__("Sub Title Typography", "section-collection")}
          value={container?.subTitle?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "subTitle",
                "typo"
              ),
            })
          }
        />
        <ColorControl
          label={__("Search Bar Backgound", "section-collection")}
          value={container?.searchBar?.background}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "searchBar",
                "background"
              ),
            })
          }
        />
        <ColorControl
          label={__("Search Text Color", "section-collection")}
          value={container?.searchBar?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "searchBar",
                "color"
              ),
            })
          }
        />
        <ColorControl
          label={__("Search Icon Color", "section-collection")}
          value={container?.searchBar?.iconColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "searchBar",
                "iconColor"
              ),
            })
          }
        />
        <ColorControl
          label={__("Search Clear Button Color", "section-collection")}
          value={container?.searchBar?.btnColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "searchBar",
                "btnColor"
              ),
            })
          }
        />
        <BorderControl
          className="mt5"
          label={__("Category Button Border")}
          value={container?.catBtn?.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catBtn",
                "border"
              ),
            })
          }
        />
        <Typography
          label={__("Category Button Typography", "section-collection")}
          value={container?.catBtn?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "catBtn", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Category Btn Colors", "section-collection")}
          value={container?.catBtn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catBtn",
                "colors"
              ),
            })
          }
        />
        <ColorsControl
          label={__("Cat Btn Active Colors", "section-collection")}
          value={container?.catBtn?.activeColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catBtn",
                "activeColors"
              ),
            })
          }
        />
        <ColorsControl
          label={__("Cat Btn Hover Colors", "section-collection")}
          value={container?.catBtn?.hoverColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catBtn",
                "hoverColors"
              ),
            })
          }
        />
      </PanelBody>
      {/* =============== lower part ============= */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Lower Part Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={ __( 'Background', 'section-collection' ) }
          value={container?.lowerBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "lowerBg"),
            })
          }
        />

        <ColorControl
          label={__("Category Title Color", "section-collection")}
          value={container?.catTitle?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catTitle",
                "color"
              ),
            })
          }
        />
        <Typography
          label={__("Category Title Typo", "section-collection")}
          value={container?.catTitle?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "catTitle",
                "typo"
              ),
            })
          }
        />
        <BorderControl
          className="mt5"
          label={__("Questions Border")}
          value={container?.question?.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "question",
                "border"
              ),
            })
          }
        />
        <ColorsControl
          label={__("Questions Colors")}
          value={container?.question?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "question",
                "colors"
              ),
            })
          }
        />
        <ColorsControl
          label={__("Questions Hover Colors")}
          value={container?.question?.hoverColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "question",
                "hoverColors"
              ),
            })
          }
        />
        <Typography
          label={__("Question Typo", "section-collection")}
          value={container?.question?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "question",
                "typo"
              ),
            })
          }
        />
        <ColorControl
          label={__("Plus Icon Color")}
          value={container?.plusIcon?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "plusIcon",
                "color"
              ),
            })
          }
        />
        <Flex>
          <FlexBlock>
            <Label className="mt0">{ __( 'Plus Icon Size', 'section-collection' ) }</Label>
          </FlexBlock>
          <FlexBlock>
            <UnitControl
              value={container?.plusIcon?.size}
              onChange={(value) =>
                setAttributes({
                  styles: updateData(
                    styles,
                    value,
                    "container",
                    "plusIcon",
                    "size"
                  ),
                })
              }
            />
          </FlexBlock>
        </Flex>
        <ColorsControl
          label={__("Answer Colors", "section-collection")}
          value={container?.answer?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "container",
                "answer",
                "colors"
              ),
            })
          }
        />
        <Typography
          label={__("Answer Typo")}
          value={container?.answer?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "container", "answer", "typo"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
