// Copy of bpl-tools 2.3.1 Components/AdvTransform/AdvTransform.js (never edited there): later free versions have no such control.
/**
	* AdvTransform Component
	*
	* @props value (required): The transform values object (Object)
	* @props onChange (required): (Function)
	* @props device (optional): The device type (e.g., 'desktop', 'tablet', 'mobile') (String)
	*/

import { __ } from '@wordpress/i18n';
import { PanelRow, RangeControl, ToggleControl, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { withSelect } from '@wordpress/data';

import CustomPopover from '../../../../../../../bpl-tools/Components/CustomPopover/CustomPopover';
import Device from '../../../../../../../bpl-tools/Components/Device/Device';
import Label from '../../../../../../../bpl-tools/Components/Label/Label';
import { offsetResetValue, rotateResetValue, scaleResetValue, skewResetValue } from './utils/options';

const AdvTransform = ({ value = {}, onChange = () => { }, device }) => {
	const { rotate = {}, offset = {}, scale = {}, skew = {}, flipX = false, flipY = false } = value || {};

	return <>
		<CustomPopover value={rotate} onClick={(val) => onChange({ ...value, rotate: val })} icon='edit' label={__('Rotate')} resetValues={rotateResetValue}>
			<PanelRow>
				<Label className='mt0'>{__('Rotate (deg)')}</Label>
				<Device />
			</PanelRow>

			<RangeControl className='bPlPanelBody' value={rotate?.[device]?.z} min={-360} max={360} onChange={(val) => onChange({ ...value, rotate: { ...value.rotate, [device]: { ...value.rotate?.[device], z: val } } })} />

			<ToggleControl className='bPlPanelBody' label={__('3D Rotate')} defaultChecked={false} defaultValue={false} checked={rotate?.threeDRotate} value={rotate?.threeDRotate} onChange={(val) => onChange({ ...value, rotate: { ...value.rotate, threeDRotate: val } })} __nextHasNoMarginBottom />

			{rotate?.threeDRotate && <>
				<PanelRow>
					<Label className='mt0'>{__('Rotate X (deg)')}</Label>
					<Device />
				</PanelRow>

				<RangeControl className='bPlPanelBody' value={rotate?.[device]?.x} min={-360} max={360} onChange={(val) => onChange({ ...value, rotate: { ...value.rotate, [device]: { ...value.rotate?.[device], x: val } } })} />

				<PanelRow>
					<Label className='mt0'>{__('Rotate Y (deg)')}</Label>
					<Device />
				</PanelRow>

				<RangeControl className='bPlPanelBody' value={rotate?.[device]?.y} min={-360} max={360} onChange={(val) => onChange({ ...value, rotate: { ...value.rotate, [device]: { ...value.rotate?.[device], y: val } } })} />
			</>}
		</CustomPopover>


		<CustomPopover value={offset} resetValues={offsetResetValue} onClick={(val) => onChange({ ...value, offset: val })} className='bPlPanelBody' icon='edit' label={__('Offset')}>
			<PanelRow> <Label className='mt0'>{__('Offset X')}</Label> <Device />
			</PanelRow>

			<UnitControl value={offset?.[device]?.x} min={-1000} max={1000} onChange={(val) => onChange({ ...value, offset: { ...value.offset, [device]: { ...value.offset?.[device], x: val } } })} />

			<PanelRow>
				<Label className='mt0'>{__('Offset Y')}</Label>
				<Device />
			</PanelRow>

			<UnitControl className='bPlPanelBody' value={offset?.[device]?.y} min={-1000} max={1000} onChange={(val) => onChange({ ...value, offset: { ...value.offset, [device]: { ...value.offset?.[device], y: val } } })} />
		</CustomPopover>


		<CustomPopover value={scale} resetValues={scaleResetValue} onClick={(val) => onChange({ ...value, scale: val })} icon='edit' label={__('Scale')}>
			<ToggleControl className='bPlPanelBody' label={__('Keep Proportions')} defaultChecked={false} defaultValue={false} checked={scale?.isProportion} value={scale?.isProportion} onChange={(val) => onChange({ ...value, scale: { ...value.scale, isProportion: val } })} __nextHasNoMarginBottom />

			{scale?.isProportion ? <>
				<PanelRow>
					<Label className='mt0'>{__('Scale')}</Label>
					<Device />
				</PanelRow>

				<RangeControl className='bPlPanelBody' value={scale?.[device]?.scale} step={0.1} min={0} max={5} onChange={(val) => onChange({ ...value, scale: { ...value.scale, [device]: { ...value.scale?.[device], scale: val } } })} />
			</> :
				<>
					<PanelRow>
						<Label className='mt0'>{__('Scale X')}</Label>
						<Device />
					</PanelRow>

					<RangeControl className='bPlPanelBody' value={scale?.[device]?.x} step={0.1} min={0} max={5} onChange={(val) => onChange({ ...value, scale: { ...value.scale, [device]: { ...value.scale?.[device], x: val } } })} />

					<PanelRow>
						<Label className='mt0'>{__('Scale Y')}</Label>
						<Device />
					</PanelRow>

					<RangeControl className='bPlPanelBody' value={scale?.[device]?.y} step={0.1} min={0} max={5} onChange={(val) => onChange({ ...value, scale: { ...value.scale, [device]: { ...value.scale?.[device], y: val }, }, })} />
				</>}
		</CustomPopover>


		<CustomPopover value={skew} resetValues={skewResetValue} onClick={(val) => onChange({ ...value, skew: val })} icon='edit' label={__('Skew')}>
			<PanelRow>
				<Label className='mt0'>{__('Skew X (deg)')}</Label>
				<Device />
			</PanelRow>

			<RangeControl className='bPlPanelBody' defaultValue={0} min={-360} max={360} value={skew?.[device]?.x} onChange={(val) => onChange({ ...value, skew: { ...value.skew, [device]: { ...value.skew?.[device], x: val } } })} />

			<PanelRow>
				<Label className='mt0'>{__('Skew Y (deg)')}</Label>
				<Device />
			</PanelRow>

			<RangeControl className='bPlPanelBody' defaultValue={0} min={-360} max={360} value={skew?.[device]?.y} onChange={(val) => onChange({ ...value, skew: { ...value.skew, [device]: { ...value.skew?.[device], y: val } } })} />
		</CustomPopover>


		<ToggleControl className='bPlPanelBody' label={__('Flip Horizontal')} checked={flipX} value={flipX} onChange={(val) => onChange({ ...value, flipX: val })} __nextHasNoMarginBottom />

		<ToggleControl className='bPlPanelBody' label={__('Flip Vertical')} checked={flipY} value={flipY} onChange={(val) => onChange({ ...value, flipY: val })} __nextHasNoMarginBottom />
	</>
}
export default withSelect((select) => {
	const { getDeviceType } = select('core/editor');

	return {
		device: getDeviceType()?.toLowerCase(),
	}
})(AdvTransform);