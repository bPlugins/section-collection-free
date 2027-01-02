// Copy of bpl-tools 2.3.1 Advanced/index.js (never edited there): later free versions have no such control.
/**
	* Advanced Component
	*
	* @props advanced (required): combined advanced settings object for all sub-sections (Object)
	* @props onChange (required): handler called with updated advanced data (Function)
	* @props enabled (optional): defEnabled - map of enabled sections and their features (Object)
	* @props id (optional): null - DOM id passed to the Animation section (String)
	*/

import { __ } from '@wordpress/i18n';
import { Notice, PanelBody } from '@wordpress/components';
import Dimension from '../../../../../../bpl-tools/Components/Dimension/Dimension';
import Mask from '../Components/Mask/Mask';
import { updateData } from '../../../../../../bpl-tools/utils/functions';
import Animation from '../../../../../../bpl-tools/Advanced/Animation';
import Background from './Background';
import BorderShadow from '../../../../../../bpl-tools/Advanced/BorderShadow';
import CustomCSS from '../../../../../../bpl-tools/Advanced/CustomCSS';
import Responsive from '../../../../../../bpl-tools/Advanced/Responsive';
import Transform from './Transform';
import Visibility from '../../../../../../bpl-tools/Advanced/Visibility';
import AdvMotionEffects from '../Components/AdvMotionEffects/AdvMotionEffects';
import AdvFloating from '../Components/AdvFloating/AdvFloating';
import AdvPosition from '../Components/AdvPosition/AdvPosition';

const defEnabled = {
	dimension: ['padding', 'margin', 'width'],
	// dimension: ['padding', 'margin', 'width', 'minWidth', 'maxWidth', 'height', 'minHeight', 'maxHeight'],
	floating: true,
	motion: true,
	position: true,
	transform: true,
	background: ['normal', 'hover', 'overlay'],
	borderShadow: ['normal', 'hover', 'border', 'shadow'],
	mask: true,
	animation: true,
	visibility: ['zIndex', 'overflow'],
	responsive: true,
	css: true
}

const Advanced = ({ advanced, onChange, enabled = defEnabled, id = null }) => {
	const { dimension = {}, transform = {}, background = {}, borderShadow = {}, mask = {}, animation = {}, visibility = {}, responsive = {}, position = {}, floating = {}, motion = {}, css = '' } = advanced || {};

	const isEnabled = (which) => Object.prototype.hasOwnProperty.call(enabled, which);

	return <>
		<PanelBody>
			<Notice status='info' isDismissible={false}>{__('Leave blank if you don\'t want to use/apply this option.')}</Notice>
		</PanelBody>

		{isEnabled('dimension') && <Dimension dimension={dimension} onChange={val => onChange(updateData(advanced, val, 'dimension'))} enabled={enabled.dimension} />}

		{
			isEnabled('motion') && <AdvMotionEffects motion={motion} onChange={val => onChange(updateData(advanced, val, 'motion'))} />
		}

		{
			isEnabled('floating') && <AdvFloating floating={floating} onChange={val => onChange(updateData(advanced, val, 'floating'))} />
		}

		{
			isEnabled('position')
			&& <AdvPosition position={position} onChange={val => onChange(updateData(advanced, val, 'position'))} />
		}

		{(isEnabled('transform')) && <Transform transform={transform} onChange={val => onChange(updateData(advanced, val, 'transform'))} />}

		{isEnabled('background') && <Background background={background} onChange={val => onChange(updateData(advanced, val, 'background'))} enabled={enabled.background} />}

		{isEnabled('borderShadow') && (enabled.borderShadow?.includes('border') || enabled.borderShadow?.includes('shadow')) && <BorderShadow borderShadow={borderShadow} onChange={val => onChange(updateData(advanced, val, 'borderShadow'))} enabled={enabled.borderShadow} />}

		{(isEnabled('mask')) && <Mask mask={mask} onChange={val => onChange(updateData(advanced, val, 'mask'))} />}

		{isEnabled('animation') && <Animation animation={animation} onChange={val => onChange(updateData(advanced, val, 'animation'))} id={id} />}

		{isEnabled('visibility') && <Visibility visibility={visibility} onChange={val => onChange(updateData(advanced, val, 'visibility'))} enabled={enabled.visibility} />}

		{isEnabled('responsive') && <Responsive responsive={responsive} onChange={val => onChange(updateData(advanced, val, 'responsive'))} />}

		{isEnabled('css') && <CustomCSS css={css} onChange={val => onChange(updateData(advanced, val, 'css'))} />}
	</>
}
export default Advanced;