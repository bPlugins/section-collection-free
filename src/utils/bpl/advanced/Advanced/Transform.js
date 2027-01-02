// Copy of bpl-tools 2.3.1 Advanced/Transform.js (never edited there): later free versions have no such control.
/**
	* Transform Component
	*
	* @props transform (optional): {} - transform settings with normal, hover and transition (Object)
	* @props onChange (optional): () => {} - handler called with updated transform data (Function)
	* @props device (required): current editor device type (String)
	*/

import { __ } from '@wordpress/i18n';
import { PanelBody, RangeControl, TabPanel } from '@wordpress/components';

import AdvTransform from '../Components/AdvTransform/AdvTransform';
import { normalHoverTabs } from '../../../../../../bpl-tools/utils/options';

const Transform = ({ transform = {}, onChange = () => { }, device }) => {
	const { normal, hover, transition } = transform || {}
	return <PanelBody className='bPlPanelBody' title={__('Transform')} initialOpen={false}>
		<TabPanel className='bPlTabPanel mini' activeClass='activeTab' tabs={normalHoverTabs}>
			{tab => <>
				{tab.name === 'normal' && <AdvTransform value={normal} device={device} onChange={value => onChange({ ...transform, normal: value })} />}

				{tab.name === 'hover' && <>
					<AdvTransform value={hover} device={device} onChange={value => onChange({ ...transform, hover: value })} />

					<RangeControl className='bPlPanelBody' label={__('Transition Duration (ms)')} value={transition} max={10000} onChange={(val) => onChange({ ...transform, transition: val })} />
				</>
				}
			</>}
		</TabPanel>
	</PanelBody>
}
export default Transform;