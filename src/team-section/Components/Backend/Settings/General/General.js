import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  SelectControl,
  __experimentalInputControl as InputControl,
  __experimentalSpacer as Spacer,
  TextareaControl,
  __experimentalNumberControl as NumberControl,
} from "@wordpress/components";
import { getNewItemByStyle, updateData } from "../../../../utils/functions";
import { styleItems } from "../../../../utils/options";
import {
  IconLibrary,
  ItemsPanel,
} from "../../../../../../../bpl-tools/Components";
import TeamItemsPanel from "../../TeamItemsPanel/TeamItemsPanel";

const General = ({ attributes, setAttributes }) => {
  const { styleSl, team } = attributes;
  const { heading, headingNumberOfPerson } = team || {};
  const { highlightText, titleText, descriptionLine1, descriptionLine2 } =
    heading || {};

  const updateStyle = (newStyle) => {
    setAttributes({
      styleSl: newStyle,
      team: styleItems?.[newStyle]?.team,
      styles: styleItems?.[newStyle]?.styles,
    });
  };

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Team Styles", "section-collection")}
        initialOpen={true}
      >
        <SelectControl
          label={__("Choose Style", "section-collection")}
          value={styleSl}
          options={[
            { label: __( 'Default', 'section-collection' ), value: "styleDefault" },
            { label: __( 'Style 1', 'section-collection' ), value: "styleOne" },
            { label: __( 'Style 2', 'section-collection' ), value: "styleTwo" },
          ]}
          onChange={updateStyle}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Team Heading", "section-collection")}
        initialOpen={false}
      >
        {styleSl === "styleDefault" && (
          <>
            <IconLibrary
              label={__("Set Badge Icon", "section-collection")}
              value={team?.heading?.icon}
              onChange={(icon) =>
                setAttributes({
                  team: {
                    ...team,
                    heading: {
                      ...team.heading,
                      icon,
                    },
                  },
                })
              }
            />
          </>
        )}

        <div style={{ marginTop: "20px" }}></div>

        {(styleSl === "styleDefault" || styleSl === "styleOne") && (
          <>
            <InputControl
              type="text"
              label={__("Subtitle", "section-collection")}
              value={heading?.subtitle}
              onChange={(subtitle) =>
                setAttributes({
                  team: {
                    ...team,
                    heading: {
                      ...team.heading,
                      subtitle,
                    },
                  },
                })
              }
            />

            <Spacer />

            <div style={{ marginTop: "20px" }}></div>

            <InputControl
              type="text"
              label={__("Title", "section-collection")}
              value={heading?.title}
              onChange={(title) =>
                setAttributes({
                  team: {
                    ...team,
                    heading: {
                      ...team.heading,
                      title,
                    },
                  },
                })
              }
            />
          </>
        )}

        {styleSl === "styleTwo" && (
          <>
            <NumberControl
              label={__("Heading Number Of Person", "section-collection")}
              value={headingNumberOfPerson}
              onChange={(headingNumberOfPerson) =>
                setAttributes({
                  team: {
                    ...team,
                    headingNumberOfPerson,
                  },
                })
              }
              min={1}
              max={100}
              step={1}
            />

            <div style={{ marginTop: "20px" }}></div>

            <InputControl
              type="text"
              label={__("Highlight Title", "section-collection")}
              value={highlightText}
              onChange={(highlighTitle) =>
                setAttributes({
                  team: updateData(
                    team,
                    highlighTitle,
                    "heading",
                    "highlightText"
                  ),
                })
              }
            />

            <div style={{ marginTop: "20px" }}></div>

            <InputControl
              type="text"
              label={__("Title", "section-collection")}
              value={titleText}
              onChange={(title) =>
                setAttributes({
                  team: updateData(team, title, "heading", "titleText"),
                })
              }
            />

            <div style={{ marginTop: "20px" }}></div>

            <TextareaControl
              label={__("Description Line 1", "section-collection")}
              value={descriptionLine1}
              onChange={(descriptionLine1) =>
                setAttributes({
                  team: updateData(
                    team,
                    descriptionLine1,
                    "heading",
                    "descriptionLine1"
                  ),
                })
              }
            />

            <div style={{ marginTop: "20px" }}></div>

            <TextareaControl
              label={__("Description Line 2", "section-collection")}
              value={descriptionLine2}
              onChange={(descriptionLine2) =>
                setAttributes({
                  team: updateData(
                    team,
                    descriptionLine2,
                    "heading",
                    "descriptionLine2"
                  ),
                })
              }
            />
          </>
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Team Items", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          styleSl={styleSl}
          attributes={team}
          setAttributes={(newTeam) =>
            setAttributes({ team: { ...team, ...newTeam } })
          }
          arrKey="items"
          newItem={getNewItemByStyle(styleSl)}
          ItemSettings={TeamItemsPanel}
          itemLabel="Team Member"
          design="sortable"
        />
      </PanelBody>
    </>
  );
};

export default General;
