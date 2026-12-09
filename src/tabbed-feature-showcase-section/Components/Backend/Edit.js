import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import TabbedFeatureShowcaseSection from '../Common/TabbedFeatureShowcaseSection';

const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<TabbedFeatureShowcaseSection attributes={ attributes } />
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	const { getDeviceType } = select( 'core/editor' );
	return {
		device: getDeviceType()?.toLowerCase(),
	};
} )( Edit );
