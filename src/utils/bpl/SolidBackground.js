/**
 * Copy of bpl-tools v2.3.1 Components/SolidBackground/SolidBackground.js (bpl-tools
 * is never edited). webpack.config.js swaps every import of the original for this
 * file. The only change: the swatch preview prints the colour through cssValue(),
 * so a saved value such as `red}body{display:none}` or `url(…)` is not printed
 * into the editor's <style> (WP.org SEC-4). The colour itself is passed on unchanged.
 */
/**
	* SolidBackground Component
	*
	* @props className (optional): '' (String)
	* @props label (optional): 'Color' (String)
	* @props value (required): The color/background value (String|Object)
	* @props onChange (optional): (Function)
	* @props gradients (optional): Array of gradients (Array)
	*/

import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';
import { Button, Dropdown } from '@wordpress/components';

import Label from '../../../../bpl-tools/Components/Label/Label';
import BButtonGroup from '../../../../bpl-tools/Components/BButtonGroup/BButtonGroup';
import { ColorControl } from '../../../../bpl-tools/Components/ColorControl/ColorControl';
import '../../../../bpl-tools/Components/SolidBackground/style.css';
import { gradient } from '../../../../bpl-tools/utils/data';
import { cssValue } from '../cssSafe';
import { GradientPicker } from '../wpComponents';

const SolidBackground = (props) => {
	const { label = __('Color'), value: rawValue, onChange = () => { }, className = '', gradients } = props;
	// The swatch preview prints the saved value into a <style>: only a value that
	// cannot end the rule or load anything is printed (WP.org SEC-4).
	const safe = 'string' === typeof rawValue && ! /url\s*\(/i.test( rawValue ) ? cssValue( rawValue ) : '';
	const value = rawValue;
	const [tab, setTab] = useState('solid');
	const id = Math.floor(Math.random() * 9999999);

	return <div className={className}>
		<style>
			{`#customColorControlPanel-${id}-dualColor{
				${safe ? `background: ${safe};` : `
					background-image: linear-gradient( 45deg, #d5d8dc 25%, transparent 0, transparent 75%, #d5d8dc 0, #d5d8dc ), linear-gradient( 45deg, #d5d8dc 25%, transparent 0, transparent 75%, #d5d8dc 0, #d5d8dc );
					background-size: 16px 16px;
					background-position: 0 0, calc(16px / 2) calc(16px / 2);
				`}
			}`}
		</style>
		<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', }}>
			<Label className=''>
				{label}
			</Label>

			<Dropdown
				className='my-container-class-name'
				contentClassName='my-popover-content-classname'
				renderToggle={({ isOpen, onToggle, onClose }) => <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
					<div id={`customColorControlPanel-${id}-dualColor`} style={{ height: '25px', width: '25px', borderRadius: '50%', border: '1px solid #ccc', }}>
					</div>
					<Button onClick={onToggle} aria-expanded={isOpen} icon='edit' />
				</div>}

				renderContent={({ isOpen, onToggle, onClose }) => (
					<div className='panel-custom-color-control-container bPlPanelCustomColorControlContainer'>
						<BButtonGroup label={__('Type:')} options={[{ label: __('Solid'), value: 'solid' }, { label: __('Gradient'), value: 'gradient' }]} value={tab} onChange={(val) => setTab(val)} />

						{tab === 'solid' && <div style={{ marginTop: '20px' }}>
							<ColorControl
								value={value}
								label={__('Color:')}
								onChange={(value) => onChange(value)}
							/>
						</div>}

						{tab === 'gradient' && <div style={{ marginTop: '10px' }}>
							<GradientPicker
								value={value || gradient}
								onChange={(value) => onChange(value)}
								gradients={gradients}
							/>
						</div>}

						<div onClick={onClose}></div>
					</div>
				)}
			/>
		</div>
	</div>
}
export default withSelect((select) => {
	const { gradients } = select('core/block-editor').getSettings();

	return {
		gradients: gradients.length > 12 ? gradients.slice(0, 12) : gradients
	};
})(SolidBackground);