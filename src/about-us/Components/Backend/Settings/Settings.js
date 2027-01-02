import {
  InspectorControls,
  BlockControls,
} from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";
import { tabController } from "../../../../../../bpl-tools/utils/functions";
import { generalStyleTabs, toolTipPresets } from "../../../utils/options";
import General from "./General/General";
import Style from "./Style/Style";
// import Advanced from "../../../../../../bpl-tools/Advanced/index";
import { themes } from "../../../utils/options";
import BPlBlockPreview from "./Panel/BPlBlockPreview/BPlBlockPreview";

const Settings = ({ attributes, setAttributes, device }) => {
  const { themeSl } = attributes;

  const updateTheme = (newTheme) => {
    setAttributes({
      themeSl: newTheme,
      about: themes[newTheme].about,
      styles: themes[newTheme].styles,
    });
  };

  return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel wp-block-b-blocks-about-us"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General
                  device={device}
                  attributes={attributes}
                  setAttributes={setAttributes}
                />
              )}

              {"style" === tab.name && (
                <Style
                  device={device}
                  attributes={attributes}
                  setAttributes={setAttributes}
                />
              )}

              {/* {"advanced" === tab.name && (
                <Advanced
                  advanced={advanced}
                  onChange={(v) => {
                    setAttributes({
                      advanced: v,
                    });
                  }}
                  // isPremium={true}
                />
              )} */}
            </>
          )}
        </TabPanel>
      </InspectorControls>

      <BlockControls>

        <BPlBlockPreview
          options={toolTipPresets}
          value={themeSl}
          onChange={(value) => updateTheme(value)}
        />
      </BlockControls>
    </>
  );
};
export default Settings;
