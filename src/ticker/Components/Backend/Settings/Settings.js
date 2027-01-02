
import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController } from '../../../../../../bpl-tools/utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
// Own copy: the newer bpl-tools has no Motion, Floating, Position, Transform, Mask or video background.
import Advanced from "../../../../utils/bpl/advanced/Advanced"
import { BplBlockPreview } from '../../../../../../bpl-tools/Components';
import theme from "../../../theme.json"
import { updateData } from '../../../utils/functions';

// Advanced panel without "Animation": it needs the AOS library, which this plugin does not ship,
// so the setting had no effect. Saved values are kept and still harmless.
const ADVANCED_ENABLED = {
	dimension: [ 'padding', 'margin', 'width' ],
	floating: true,
	motion: true,
	position: true,
	transform: true,
	background: [ 'normal', 'hover', 'overlay' ],
	borderShadow: [ 'normal', 'hover', 'border', 'shadow' ],
	mask: true,
	visibility: [ 'zIndex', 'overflow' ],
	responsive: true,
	css: true,
};

const Settings = ({ attributes, setAttributes,device,clientId}) => {
	const { alignment,advanced } = attributes;

	return <>
		<InspectorControls>

			<TabPanel className='bPlTabPanel wp-block-b-blocks-test-purpose' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}
			>
				{
					tab => <>
						{'general' === tab.name && <General device={device} attributes={attributes} setAttributes={setAttributes} />}

						{'style' === tab.name && <Style device={device} attributes={attributes} setAttributes={setAttributes} />}

						{'advanced' === tab.name && <Advanced advanced={advanced} onChange={val=>setAttributes({advanced:val})} enabled={ ADVANCED_ENABLED }  />}
					</>
				}
			</TabPanel>
		</InspectorControls>


		<BlockControls>

			<AlignmentToolbar value={alignment} onChange={val => setAttributes({ alignment: val })} describedBy={__('Block Name Alignment')} alignmentControls={[
				{ title: __('Block Name in left', 'section-collection'), align: 'left', icon: 'align-left' },
				{ title: __('Block Name in center', 'section-collection'), align: 'center', icon: 'align-center' },
				{ title: __('Block Name in right', 'section-collection'), align: 'right', icon: 'align-right' }
			]} 
			/>
			<BplBlockPreview blocks={theme} value={attributes?.selectTheme} onChange={(value)=>{setAttributes({selectTheme:updateData(attributes,value,"selectTheme")})}} clientId={clientId} />


		</BlockControls>
	</>;
};
export default Settings;