import { InspectorControls } from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";
import { tabController } from "../../../../../../bpl-tools/utils/functions";
import { generalStyleTabs } from "../../../utils/options";
import General from "./General/General";
import Style from "./Style/Style";

// 2.0.15: removed a toolbar alignment control that saved to an attribute the block never had (it did nothing).
const Settings = ({ attributes, setAttributes, device }) => (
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
            <General attributes={attributes} setAttributes={setAttributes} device={device} />
          )}

          {"style" === tab.name && (
            <Style attributes={attributes} setAttributes={setAttributes} device={device} />
          )}
        </>
      )}
    </TabPanel>
  </InspectorControls>
);
export default Settings;
