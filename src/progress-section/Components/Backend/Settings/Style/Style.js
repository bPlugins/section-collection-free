import { __ } from "@wordpress/i18n";
import {
  PanelBody,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import { Background, ColorControl, ColorsControl, Typography } from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";


const Style = ({ attributes, setAttributes }) => {
  const { styles, options } = attributes;
  



  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Styles", "section-collection")}
        initialOpen={true}
      >
        <Background
          label={__("Section Backgorund", "section-collection")}
          value={styles?.sectionBg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "sectionBg"),
            })
          }
        />
      </PanelBody>
      {options?.isStatPanel && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Stat Panel Styles", "section-collection")}
          initialOpen={false}
        >
          <Background
            label={__("Section Backgorund", "section-collection")}
            value={styles?.statPanel?.bg}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "statPanel", "bg"),
              })
            }
          />
          <ColorControl
            label={__("Title Color", "section-collection")}
            value={styles?.statPanel?.title?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "title",
                  "color",
                ),
              })
            }
          />
          <Typography
            label={__("Title Typo", "section-collection")}
            value={styles?.statPanel?.title?.typo}
            onChange={(value) =>
              setAttributes({
                styles: updateData(styles, value, "statPanel", "title", "typo"),
              })
            }
          />
          <ColorControl
            label={__("Sub Title Color", "section-collection")}
            value={styles?.statPanel?.subTitle?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "subTitle",
                  "color",
                ),
              })
            }
          />
          <Typography
            label={__("Sub Title Typo", "section-collection")}
            value={styles?.statPanel?.subTitle?.typo}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "subTitle",
                  "typo",
                ),
              })
            }
          />
          <ColorControl
            label={__("Progress Value Color", "section-collection")}
            value={styles?.statPanel?.progress?.value?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "progress",
                  "value",
                  "color",
                ),
              })
            }
          />
          <Typography
            label={__("Progress Value Typo", "section-collection")}
            value={styles?.statPanel?.progress?.value?.typo}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "progress",
                  "value",
                  "typo",
                ),
              })
            }
          />
          <ColorControl
            label={__("Progress Label Color", "section-collection")}
            value={styles?.statPanel?.progress?.label?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "progress",
                  "label",
                  "color",
                ),
              })
            }
          />
          <Typography
            label={__("Progress Label Typo", "section-collection")}
            value={styles?.statPanel?.progress?.label?.typo}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "progress",
                  "label",
                  "typo",
                ),
              })
            }
          />
          <ColorControl
            label={__("Card Bg", "section-collection")}
            value={styles?.statPanel?.statCard?.bgColor}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "statCard",
                  "bgColor",
                ),
              })
            }
          />
          <ColorControl
            label={__("Card Value", "section-collection")}
            value={styles?.statPanel?.statCard?.value}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "statCard",
                  "value",
                ),
              })
            }
          />
          <ColorControl
            label={__("Card Label Color", "section-collection")}
            value={styles?.statPanel?.statCard?.text?.color}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "statCard",
                  "text",
                  "color",
                ),
              })
            }
          />
          <Typography
            label={__("Card Label Typo", "section-collection")}
            value={styles?.statPanel?.statCard?.text?.typo}
            onChange={(value) =>
              setAttributes({
                styles: updateData(
                  styles,
                  value,
                  "statPanel",
                  "statCard",
                  "text",
                  "typo",
                ),
              })
            }
          />
          {options?.isNotice && (
            <>
              <ColorsControl
                label={__("Card Notice Colors", "section-collection")}
                value={styles?.statPanel?.notice?.colors}
                onChange={(value) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "statPanel",
                      "notice",
                      "colors",
                    ),
                  })
                }
              />
              <Typography
                label={__("Card Notice Typo", "section-collection")}
                value={styles?.statPanel?.notice?.typo}
                onChange={(value) =>
                  setAttributes({
                    styles: updateData(
                      styles,
                      value,
                      "statPanel",
                      "notice",
                      "typo",
                    ),
                  })
                }
              />
            </>
          )}
        </PanelBody>
      )}
      <PanelBody
        className="bPlPanelBody"
        title={__("Task Panel Styles", "section-collection")}
        initialOpen={false}
      >
        <Background
          label={__("Section Backgorund", "section-collection")}
          value={styles?.taskPanel?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Title Color", "section-collection")}
          value={styles?.taskPanel?.title?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "title", "color"),
            })
          }
        />
        <Typography
          label={__("Title Typo", "section-collection")}
          value={styles?.taskPanel?.title?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "title", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Task Field BG", "section-collection")}
          value={styles?.taskPanel?.taskField?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "taskField", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Task Field Text Color", "section-collection")}
          value={styles?.taskPanel?.taskField?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "taskField",
                "color",
              ),
            })
          }
        />
        <ColorControl
          label={__("Task Field Placeholder Color", "section-collection")}
          value={styles?.taskPanel?.taskField?.placeholderColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "taskField",
                "placeholderColor",
              ),
            })
          }
        />
        <BorderControl
          label={__("Task Field Border", "section-collection")}
          value={styles?.taskPanel?.taskField?.border}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "taskField",
                "border",
              ),
            })
          }
        />
        <ColorsControl
          label={__("Add Buttons Colors", "section-collection")}
          value={styles?.taskPanel?.addBtn?.colors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "addBtn",
                "colors",
              ),
            })
          }
        />
        <Typography
          label={__("Add Button Typo", "section-collection")}
          value={styles?.taskPanel?.addBtn?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "addBtn", "typo"),
            })
          }
        />
        <ColorsControl
          label={__("Catagory Buttons Colors", "section-collection")}
          value={styles?.taskPanel?.catBtn?.normalColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "catBtn",
                "normalColors",
              ),
            })
          }
        />
        <ColorsControl
          label={__("Catagory Buttons Active Colors", "section-collection")}
          value={styles?.taskPanel?.catBtn?.activeColors}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "catBtn",
                "activeColors",
              ),
            })
          }
        />
        <Typography
          label={__("Catagory Button Typo", "section-collection")}
          value={styles?.taskPanel?.catBtn?.typo}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "catBtn", "typo"),
            })
          }
        />
        <ColorControl
          label={__("Task BG Color", "section-collection")}
          value={styles?.taskPanel?.task?.bg}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "task", "bg"),
            })
          }
        />
        <ColorControl
          label={__("Task Color", "section-collection")}
          value={styles?.taskPanel?.task?.color}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "task", "color"),
            })
          }
        />
        <ColorControl
          label={__("Done Task Color", "section-collection")}
          value={styles?.taskPanel?.task?.doneColor}
          onChange={(value) =>
            setAttributes({
              styles: updateData(
                styles,
                value,
                "taskPanel",
                "task",
                "doneColor",
              ),
            })
          }
        />
        <ColorControl
          label={__("Mark Icon Color", "section-collection")}
          value={styles?.taskPanel?.task?.mark}
          onChange={(value) =>
            setAttributes({
              styles: updateData(styles, value, "taskPanel", "task", "mark"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
