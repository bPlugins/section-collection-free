import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import PressMentionsSection from '../Common/PressMentionsSection';

const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Style attributes={ attributes } id={ `block-${ clientId }` } />
				<PressMentionsSection attributes={ attributes } />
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
