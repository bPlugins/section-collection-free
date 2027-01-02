import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Dashicon, Dropdown, PanelRow, __experimentalUnitControl as UnitControl } from '@wordpress/components';
import { BButtonGroup, ColorControl, Label } from '../../../../../../bpl-tools/Components';
import { emUnit, pxUnit, remUnit } from '../../../../../../bpl-tools/utils/options';
import { gearIcon } from '../../../../../../bpl-tools/utils/icons';

// 2.1.5: the bpl-tools ShadowControl without its "Shadow Inset?" switch. The pricing table never used that value, so
// the switch did nothing. A saved isInset stays in the post. bpl-tools itself is not edited.
const DEFAULT_SHADOW = { hOffset: '0px', vOffset: '0px', blur: '0px', spreed: '0px', color: '#7090b0', isInset: false };

const ShadowControl = ({ className = '', label, value, onChange, defaults = [] }) => {
	const [activeIndex, setActiveIndex] = useState(0);

	const shadow = (value?.length ? value : null) || (defaults?.length ? defaults : null) || [DEFAULT_SHADOW];
	const current = shadow[activeIndex] || {};

	const getDefault = (property) => defaults?.[activeIndex]?.[property] || DEFAULT_SHADOW[property];
	const updateShadow = (property, val) => onChange(shadow.map((item, i) => (i === activeIndex ? { ...item, [property]: val } : item)));

	const duplicateShadow = (e) => {
		e.preventDefault();
		onChange([...shadow.slice(0, activeIndex), { ...shadow[activeIndex] }, ...shadow.slice(activeIndex)]);
		setActiveIndex(activeIndex + 1);
	};

	const removeShadow = (e) => {
		e.preventDefault();
		onChange([...shadow.slice(0, activeIndex), ...shadow.slice(activeIndex + 1)]);
		setActiveIndex(0 === activeIndex ? 0 : activeIndex - 1);
	};

	const unitRow = (property, rowLabel) => (
		<PanelRow>
			<UnitControl label={rowLabel} labelPosition='left' value={current[property] || ''} onChange={(val) => updateShadow(property, val)} units={[pxUnit(), emUnit(), remUnit()]} />
			{current[property] && current[property] !== getDefault(property) && <Button icon='image-rotate' className='bPlResetVal' onClick={() => updateShadow(property, getDefault(property))} />}
		</PanelRow>
	);

	return <PanelRow className={`bPlDropdown ${className}`}>
		<Label className='mt5'>{label}</Label>

		<Dropdown className='bPlDropdownContainer' contentClassName='bPlDropdownPopover' popoverProps={{ placement: 'bottom-end' }}
			renderToggle={({ isOpen, onToggle }) => <Button icon='edit' onClick={() => { onToggle(); setActiveIndex(0); }} aria-expanded={isOpen} />}
			renderContent={() => <>
				{1 < shadow.length && <PanelRow>
					<Label className=''>{__('Shadow:', 'section-collection')}</Label>
					<BButtonGroup label='' value={activeIndex} onChange={(val) => setActiveIndex(val)} options={shadow.map((_, index) => ({ label: index + 1 + '', value: index }))} borderRadius='5px' />
				</PanelRow>}

				{unitRow('hOffset', __('Horizontal Offset:', 'section-collection'))}
				{unitRow('vOffset', __('Vertical Offset:', 'section-collection'))}
				{unitRow('blur', __('Blur:', 'section-collection'))}
				<small>{__('Blur cannot be negative value!', 'section-collection')}</small>
				{unitRow('spreed', __('Spread:', 'section-collection'))}

				<ColorControl label={__('Color:', 'section-collection')} value={current.color || ''} onChange={(val) => updateShadow('color', val)} defaultColor={getDefault('color')} />

				<PanelRow className='itemAction mt20'>
					{1 < shadow.length && <Button className='removeItem' label={__('Remove', 'section-collection')} onClick={removeShadow}><Dashicon icon='no' />{__('Remove', 'section-collection')}</Button>}

					<Button className='duplicateItem' label={__('Duplicate', 'section-collection')} onClick={duplicateShadow}>{gearIcon}{__('Duplicate', 'section-collection')}</Button>
				</PanelRow>

				<br />
				<div className='addItem'>
					<Button label={__('Add New Shadow', 'section-collection')} onClick={() => onChange([...shadow, DEFAULT_SHADOW])}><Dashicon icon='plus' />{__('Add New Shadow', 'section-collection')}</Button>
				</div>
			</>}
		/>
	</PanelRow>;
};

export default ShadowControl;
