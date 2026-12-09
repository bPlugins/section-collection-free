import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  BlockControls,
  AlignmentToolbar,
} from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";
import { tabController } from "../../../../../../bpl-tools/utils/functions";
import { generalStyleTabs } from "../../../utils/options";
import General from "./General/General";
import Style from "./Style/Style";
import { BplBlockPreview } from "../../../../../../bpl-tools/Components";
import themesRaw from "./theme.json";
import { resolveAssets } from '../../../../utils/assets';
import { updateData } from "../../../utils/functions";

const themes = resolveAssets( themesRaw );

const Settings = ({ attributes, setAttributes, device, clientId }) => {
  const { alignment } = attributes;

  return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel wp-block-b-blocks-test-purpose"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General
                  attributes={attributes}
                  setAttributes={setAttributes}
                  device={device}
                />
              )}

              {"style" === tab.name && (
                <Style attributes={attributes} setAttributes={setAttributes} />
              )}
            </>
          )}
        </TabPanel>
      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          value={alignment}
          onChange={(val) => setAttributes({ alignment: val })}
          describedBy={__("Block Name Alignment")}
          alignmentControls={[
            {
              title: __("left", "section-collection"),
              align: "left",
              icon: "align-left",
            },
            {
              title: __("center", "section-collection"),
              align: "center",
              icon: "align-center",
            },
            {
              title: __("right", "section-collection"),
              align: "right",
              icon: "align-right",
            },
          ]}
        />

        <BplBlockPreview
          blocks={themes}
          clientId={clientId}
          value={attributes.selectedTheme}
          onChange={(value) =>
            setAttributes({
              selectedTheme: updateData(attributes, value, "selectedTheme"),
            })
          }
        />
      </BlockControls>
    </>
  );
};
export default Settings;
