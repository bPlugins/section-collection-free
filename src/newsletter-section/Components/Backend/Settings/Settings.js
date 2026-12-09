import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController } from '../../../../../../bpl-tools/utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = ( { attributes, setAttributes, device, previewState, setPreviewState } ) => {
	return (
		<>
			<InspectorControls>
				<TabPanel
					className="bPlTabPanel"
					activeClass="activeTab"
					tabs={ generalStyleTabs }
					onSelect={ tabController }
				>
					{ ( tab ) => (
						<>
							{ 'general' === tab.name && (
								<General { ...{ attributes, setAttributes, device, previewState, setPreviewState } } />
							) }
							{ 'style' === tab.name && (
								<Style { ...{ attributes, setAttributes, device } } />
							) }
						</>
					) }
				</TabPanel>
			</InspectorControls>
		</>
	);
};

export default Settings;
