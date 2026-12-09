// import Advanced from '../../../../../bpl-tools/Advanced/index';
import { __ } from '@wordpress/i18n';
import { InspectorControls, BlockControls, AlignmentToolbar } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';
import { tabController, updateData, } from '../../../../../../bpl-tools/utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';
import themeDataRaw from "./theme.json";
import { resolveAssets } from '../../../../utils/assets';
import { BplBlockPreview } from '../../../../../../bpl-tools/Components';

const themeData = resolveAssets( themeDataRaw );




const Settings = ({ attributes, setAttributes, clientId, device }) => {
	const { alignment, layout } = attributes;


	return <>
		<InspectorControls>

			<TabPanel className='bPlTabPanel wp-block-b-blocks-call-to-actions' activeClass='activeTab' tabs={generalStyleTabs} onSelect={tabController}
			>
				{
					tab => <>
						{'general' === tab.name && <General attributes={attributes} setAttributes={setAttributes} />}

						{'style' === tab.name && <Style attributes={attributes} setAttributes={setAttributes} device={device} />}

						{/* {'advanced' === tab.name && <Advanced advanced={advanced} onChange={(newData) => setAttributes({ advanced: newData })} isPremium={true} />} */}
					</>
				}
			</TabPanel>
		</InspectorControls>


		<BlockControls>

			<AlignmentToolbar value={alignment} onChange={val => setAttributes({ alignment: val })} describedBy={__('Block Name Alignment')} alignmentControls={[
				{ title: __('Block Name in left', 'section-collection'), align: 'left', icon: 'align-left' },
				{ title: __('Block Name in center', 'section-collection'), align: 'center', icon: 'align-center' },
				{ title: __('Block Name in right', 'section-collection'), align: 'right', icon: 'align-right' }
			]} />

			<BplBlockPreview blocks={themeData} clientId={clientId} value={layout?.theme} minHeight="150px" minWidth="400px"
				onChange={(value) => {setAttributes({ layout: updateData(layout, value, "theme")})}}
			/>
		</BlockControls>
	</>;
};
export default Settings;