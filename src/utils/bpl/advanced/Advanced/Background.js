// Copy of bpl-tools 2.3.1 Advanced/Background.js (never edited there): later free versions have no such control.
/**
	* Background Component
	*
	* @props background (required): background settings keyed by tab name (Object)
	* @props onChange (required): handler called with updated background data (Function)
	* @props enabled (required): list of enabled tabs/features e.g. normal, hover, overlay (Array)
	* @props device (injected via withSelect): current editor device type, lowercased (String)
	*/

import { __ } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';
import { PanelBody, TabPanel, RangeControl } from '@wordpress/components';

import AdvBackground from '../Components/AdvBackground/AdvBackground';
import OverlayControl from '../Components/OverlayControl/OverlayControl';
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import { normalHoverTabs } from '../../../../../../bpl-tools/utils/options';

const Background = ({ background, onChange, enabled }) => {
	const tabs = enabled?.filter(e => 'overlay' !== e)?.map(e => ({ title: normalHoverTabs.find(t => t.name === e)?.title || e, name: e }));

	const isEnabled = (which) => enabled.includes(which);

	return <PanelBody className='bPlPanelBody' title={__('Background')} initialOpen={false}>
		<TabPanel className='bPlTabPanel small' activeClass='activeTab' tabs={tabs}>{tab => <>
			{'normal' === tab.name && <>
				<AdvBackground name={__('Background Type')} value={background?.[tab.name]} onChange={(val) => onChange(updateData(background, val, tab.name))} isVideo={true} />

				{isEnabled('overlay') && <OverlayControl value={background?.overlay} onChange={(val) => onChange(updateData(background, val, 'overlay'))} />}
			</>}

			{'hover' === tab.name && <>
				<RangeControl className='mt10 mb10' label={__('Hover Transition')} value={background?.transition || 0.4} onChange={val => onChange(updateData(background, val, 'transition'))} min={0} max={10} step={0.05} />

				<AdvBackground name={__('Hover Background Type')} value={background?.[tab.name]} onChange={(val) => onChange(updateData(background, val, tab.name))} isVideo={false} isHover={true} />

				{isEnabled('overlay') && <OverlayControl value={background?.hoverOverlay} onChange={(val) => onChange(updateData(background, val, 'hoverOverlay'))} />}
			</>}
		</>}
		</TabPanel>
	</PanelBody>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	}
})(Background);