// Copy of bpl-tools 2.3.1 Components/AdvBackground/AdvBackground.js (never edited there): later free versions have no such control.
import { __, sprintf } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';
import { TabPanel, PanelRow, __experimentalInputControl as InputControl, SelectControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';

import Label from '../../../../../../../bpl-tools/Components/Label/Label';
import Device from '../../../../../../../bpl-tools/Components/Device/Device';
import Gradient from '../../../../../../../bpl-tools/Components/Gradient/Gradient';
import SolidBackground from '../../../../../../../bpl-tools/Components/SolidBackground/SolidBackground';
import { MediaArea } from '../../../../../../../bpl-tools/Components/MediaControl/MediaControl';
import { bgTabs, imgAttachmentOptions, imgPositionOptions, imgRepeatOptions, imgSizeOptions, unitOptions } from './utils/options';

/**
 * @function
 * @name AdvBackground
 * @description A wrapper for the background type control.
 * @param {Object} props Component props
 * @param {string} [props.name=Background] The name of the property.
 * @param {Object} [props.value] The current value of the background.
 * @param {function} [props.onChange] The function to call when the value changes.
 * @param {boolean} [props.isVideo=false] Whether the background is a video or not.
 * @param {string} [props.device] The device type.
 * @returns {ReactElement} A React element.
 */
const AdvBackground = ({ name = __('Background'), value, onChange, isVideo = false, device }) => {
	const { type = 'color', color = '', gradient = {}, img = {}, video = {} } = value || {};
	const { position = 'center center', xPosition, yPosition, attachment, repeat = 'no-repeat', size = 'cover', customSize, } = img?.[device] || {};

	return <>
		<Label className='mt10 mb10'>{name}</Label>
		<TabPanel className='bPlTabPanel mini' activeClass='activeTab' tabs={isVideo ? bgTabs : bgTabs.filter(t => t.name !== 'video')} initialTabName={type} onSelect={tab => onChange({ ...value, type: tab })}>{tab => <>
			{'color' === tab.name && <SolidBackground className='mt20' label={sprintf(/* translators: %s: Background control name, e.g. Background. */ __('%s Color'), name)} value={color} onChange={(val) => onChange({ ...value, color: val })} />}

			{'gradient' === tab.name && <Gradient value={gradient} onChange={(val) => onChange({ ...value, gradient: val })} />}

			{'image' === tab.name && <>
				<Label className='mt10 mb10'>{sprintf(/* translators: %s: Background control name, e.g. Background. */ __('%s Image'), name)}</Label>

				<MediaArea label={__('Upload Image')} value={value?.img} onChange={(val) => onChange({ ...value, img: { ...img, url: val.url } })} width='100%' height='100%' />

				{img?.url && <>
					<PanelRow className='mt20'>
						<Label className=''>{__('Position')}</Label>
						<Device />
					</PanelRow>
					<SelectControl value={position} options={imgPositionOptions} onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], position: val } } })} />

					{position === 'custom' && <>
						<PanelRow className='mt15'>
							<Label className=''>{__('X Position')}</Label>
							<Device />
						</PanelRow>
						<UnitControl units={unitOptions} value={xPosition} min={-2000} max={2000} onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], xPosition: val } } })} />

						<PanelRow className='mt15'>
							<Label className=''>{__('Y Position')}</Label>
							<Device />
						</PanelRow>
						<UnitControl
							units={unitOptions}
							value={yPosition}
							min={-2000}
							max={2000}
							onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], yPosition: val } } })}
						/>
					</>}

					<PanelRow className='mt20'>
						<Label className=''>{__('Attachment')}</Label>
						<Device />
					</PanelRow>
					<SelectControl
						value={attachment}
						options={imgAttachmentOptions}
						onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], attachment: val } } })}
					/>

					<PanelRow className='mt20'>
						<Label className=''>{__('Repeat')}</Label>
						<Device />
					</PanelRow>
					<SelectControl
						value={repeat}
						options={imgRepeatOptions}
						onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], repeat: val } } })}
					/>

					<PanelRow className='mt20'>
						<Label className=''>{__('Size')}</Label>
						<Device />
					</PanelRow>
					<SelectControl
						value={size}
						options={imgSizeOptions}
						onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], size: val } } })}
					/>

					{size === 'custom' && <>
						<PanelRow className='mt15'>
							<Label className=''>{__('Width')}</Label>
							<Device />
						</PanelRow>
						<UnitControl
							units={unitOptions}
							value={customSize}
							min={-2000}
							max={2000}
							onChange={val => onChange({ ...value, img: { ...img, [device]: { ...img[device], customSize: val } } })}
						/>
					</>}
				</>}
			</>}


			{'video' === tab.name && <>
				<Label className='mt10 mb10'>{sprintf(/* translators: %s: Background control name, e.g. Background. */ __('%s Video'), name)}</Label>

				<MediaArea loop={video?.loop} types={['video/mp4', 'video/3gpp', 'video/x-ms-wmv']} isVideo={true} value={video} onChange={(val) => onChange({ ...value, video: { ...video, url: val.url } })} label={__('Upload Video')} />

				<InputControl style={{ marginTop: '10px' }} label={__('Inline Upload')} labelPosition='top' type='text' value={video?.url} onChange={val => onChange({ ...value, video: { ...video, url: val } })} placeholder={__('Insert your video link..')} />

				{video?.url && <ToggleControl className='mt10' label={__('Loop')} checked={video?.loop} value={video?.loop} onChange={val => onChange({ ...value, video: { ...video, loop: val } })} __nextHasNoMarginBottom />}
			</>}
		</>}
		</TabPanel>
	</>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase()
	}
})(AdvBackground);