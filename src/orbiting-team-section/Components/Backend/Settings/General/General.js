import { __ } from "@wordpress/i18n";

import {
  PanelBody,
  TextControl,
  ToggleControl,
} from "@wordpress/components";
import { updateData } from "../../../../utils/functions";
import { assetUrl } from '../../../../../utils/assets';
import {
  BButtonGroup,
  InlineMediaUpload,
  ItemsPanel,
} from "../../../../../../../bpl-tools/Components";

const MemberSettings = ({ index, value, onChange }) => {
  const item = value[index] || {};
  return (
    <>
      <TextControl
        label={__("Name", "section-collection")}
        value={item.name}
        onChange={(v) => onChange(updateData(value, v, index, "name"))}
      />
      <InlineMediaUpload
        label={__("Image", "section-collection")}
        value={item.img}
        onChange={(v) => onChange(updateData(value, v, index, "img"))}
      />
      <TextControl
        label={__("Link", "section-collection")}
        value={item.link}
        onChange={(v) => onChange(updateData(value, v, index, "link"))}
      />
    </>
  );
};

const General = ({ attributes, setAttributes }) => {
  const { orbitTeam = {}, teamMembers = [], options = {} } = attributes;

  const handleAddOrbit = () => {
    const orbitNames = [
      "one",
      "two",
      "three",
      "four",
      "five",
      "six",
      "seven",
      "eight",
      "nine",
      "ten",
    ];
    const currentMembers = teamMembers || [];
    if (currentMembers.length < 10) {
      const nextIndex = currentMembers.length;
      const nextName = orbitNames[nextIndex];
      const memberCount = nextIndex + 1;

      const demoMembers = Array.from({ length: memberCount }, (_, i) => ({
        name: `Member ${i + 1}`,
        img: assetUrl( 'images/defaults/avatar-120-img-47.webp' ),
        link: "#",
      }));

      const newOrbit = { [nextName]: demoMembers };
      setAttributes({
        teamMembers: [...currentMembers, newOrbit],
      });
    }
  };

  const handleRemoveOrbit = () => {
    const currentMembers = teamMembers || [];
    if (currentMembers.length > 1) {
      const newMembers = currentMembers.slice(0, -1);
      setAttributes({
        teamMembers: newMembers,
      });

      // Reset orbitValue if the currently selected orbit was removed
      const lastOrbitKey = Object.keys(
        currentMembers[currentMembers.length - 1],
      )[0];
      if (options.orbitValue === lastOrbitKey) {
        const nextSelected =
          newMembers.length > 0
            ? Object.keys(newMembers[newMembers.length - 1])[0]
            : "";
        setAttributes({ options: { ...options, orbitValue: nextSelected } });
      }
    }
  };

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Header", "section-collection")}
        initialOpen={true}
      >
        {options?.showTag && (
          <TextControl
            label={__("Tag", "section-collection")}
            className="mt10"
            placeholder={ __( 'Enter tag', 'section-collection' ) }
            value={orbitTeam.tag}
            onChange={(v) =>
              setAttributes({ orbitTeam: updateData(orbitTeam, v, "tag") })
            }
          />
        )}
        {options?.showTitle && (
          <TextControl
            label={__("Title", "section-collection")}
            className="mt10"
            placeholder={ __( 'Enter title', 'section-collection' ) }
            value={orbitTeam.title}
            onChange={(v) =>
              setAttributes({ orbitTeam: updateData(orbitTeam, v, "title") })
            }
          />
        )}
        {options?.showSubTitle && (
          <TextControl
            label={__("Sub Title", "section-collection")}
            className="mt10"
            placeholder={ __( 'Enter sub title', 'section-collection' ) }
            value={orbitTeam.subTitle}
            onChange={(v) =>
              setAttributes({ orbitTeam: updateData(orbitTeam, v, "subTitle") })
            }
          />
        )}
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Brand Mark", "section-collection")}
        initialOpen={false}
      >
        {!options?.uploadImage && (
          <>
            <TextControl
              label={__("Mark", "section-collection")}
              className="mt10"
              placeholder={ __( 'Enter mark', 'section-collection' ) }
              value={orbitTeam.brankMark}
              onChange={(v) =>
                setAttributes({
                  orbitTeam: updateData(orbitTeam, v, "brankMark"),
                })
              }
            />
            <TextControl
              label={__("Title", "section-collection")}
              className="mt10"
              placeholder={ __( 'Enter title', 'section-collection' ) }
              value={orbitTeam.brankTitle}
              onChange={(v) =>
                setAttributes({
                  orbitTeam: updateData(orbitTeam, v, "brankTitle"),
                })
              }
            />
            <TextControl
              label={__("Est.", "section-collection")}
              className="mt10"
              placeholder={ __( 'Enter est', 'section-collection' ) }
              value={orbitTeam.brankEst}
              onChange={(v) =>
                setAttributes({
                  orbitTeam: updateData(orbitTeam, v, "brankEst"),
                })
              }
            />
          </>
        )}
        <ToggleControl
          className="mt10"
          label={__("Upload Image", "section-collection")}
          checked={options.uploadImage}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "uploadImage") })
          }
        />
        {options.uploadImage && (
          <InlineMediaUpload
            label={__("Image", "section-collection")}
            className="mt10"
            value={options.image}
            onChange={(v) =>
              setAttributes({ options: updateData(options, v, "image") })
            }
          />
        )}
      </PanelBody>
      <PanelBody
        title={__("Orbit Team Add Or Remove", "section-collection")}
        className="bPlPanelBody"
        initialOpen={false}
      >
        <BButtonGroup
          className="mt10"
          label={__("", "section-collection")}
          value={options.orbitValue}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "orbitValue") })
          }
          options={
            teamMembers?.map((item) => {
              const key = Object.keys(item)[0];
              return {
                value: key,
                label: key.charAt(0).toUpperCase() + key.slice(1), // Capitalizes the first letter (e.g. "One")
              };
            }) || []
          }
        />

        {options.orbitValue && (
          <ItemsPanel
            design="sortable"
            itemLabel={__("Member", "section-collection")}
            value={
              teamMembers.find(
                (orbit) => Object.keys(orbit)[0] === options.orbitValue,
              )?.[options.orbitValue] || []
            }
            onChange={(newMembers) => {
              const orbitIndex = teamMembers.findIndex(
                (orbit) => Object.keys(orbit)[0] === options.orbitValue,
              );
              if (orbitIndex !== -1) {
                const updatedTeamMembers = [...teamMembers];
                updatedTeamMembers[orbitIndex] = {
                  [options.orbitValue]: newMembers,
                };
                setAttributes({ teamMembers: updatedTeamMembers });
              }
            }}
            newItem={{
              name: "",
              img: assetUrl( 'images/defaults/avatar-120-img-47.webp' ),
              link: "#",
            }}
            ItemSettings={MemberSettings}
          />
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "15px",
          }}
        >
          <button
            onClick={handleAddOrbit}
            style={{
              padding: "10px 20px",
              background: "#007cba",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "500",
              fontSize: "12px",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#006799")}
            onMouseOut={(e) => (e.target.style.background = "#007cba")}
            disabled={teamMembers?.length >= 10}
          >
            {teamMembers?.length >= 10
              ? __("Limit Reached", "section-collection")
              : __("Add Orbit", "section-collection")}
          </button>
          <button
            onClick={handleRemoveOrbit}
            style={{
              padding: "10px 20px",
              background: "#d63638",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              fontWeight: "500",
              fontSize: "12px",
              marginLeft: "10px",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#b32d2e")}
            onMouseOut={(e) => (e.target.style.background = "#d63638")}
            disabled={teamMembers?.length <= 1}
          >
            {__("Remove Orbit", "section-collection")}
          </button>
        </div>
      </PanelBody>
      <PanelBody
        initialOpen={false}
        className="bPlPanelBody"
        title={__("Elements", "section-collection")}
      >
        <ToggleControl
          className="mt10"
          label={__("Show Tag", "section-collection")}
          checked={options.showTag}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "showTag") })
          }
        />
        <ToggleControl
          className="mt10"
          label={__("Show Title", "section-collection")}
          checked={options.showTitle}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "showTitle") })
          }
        />
        <ToggleControl
          className="mt10"
          label={__("Show Sub Title", "section-collection")}
          checked={options.showSubTitle}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "showSubTitle") })
          }
        />
        <ToggleControl
          className="mt10"
          label={__("Link Open In New Tab", "section-collection")}
          checked={options.linkOpen}
          onChange={(v) =>
            setAttributes({ options: updateData(options, v, "linkOpen") })
          }
        />
      </PanelBody>
    </>
  );
};

export default General;
