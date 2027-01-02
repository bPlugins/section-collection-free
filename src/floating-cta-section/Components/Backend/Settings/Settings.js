
import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController } from '../../../../../../bpl-tools/utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = ({ attributes, setAttributes, device }) => {
	return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel wp-block-bpsc-floating-cta-section"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General {...{ attributes, setAttributes, device }} />
              )}

              {"style" === tab.name && (
                <Style {...{ attributes, setAttributes }} />
              )}
            </>
          )}
        </TabPanel>
      </InspectorControls>

    </>
  );
};
export default Settings;