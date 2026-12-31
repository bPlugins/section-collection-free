import { useBlockProps } from '@wordpress/block-editor';
import { withSelect } from '@wordpress/data';
import Settings from './Settings/Settings';
import Style from '../Common/Style';
import AnnouncementBarSection from '../Common/AnnouncementBarSection';
import { getEditorDevice } from '../../../utils/editorDevice';

const Edit = ( props ) => {
	const { attributes, setAttributes, clientId, device } = props;

	// Inject a synthetic _runtime.targetTs so CountdownInline ticks in the editor.
	const countdownTarget = attributes?.content?.countdownTarget || '';
	let editorTargetTs = 0;

	if ( countdownTarget ) {
		try {
			const parsed = Date.parse( countdownTarget );
			if ( ! isNaN( parsed ) ) {
				editorTargetTs = parsed / 1000;
			}
		} catch ( e ) {
			editorTargetTs = 0;
		}
	}

	const editorAttributes = {
		...attributes,
		_runtime: { targetTs: editorTargetTs },
	};

	return (
		<>
			<Settings { ...{ attributes, setAttributes, device } } />

			<div { ...useBlockProps() }>
				<Style attributes={ editorAttributes } id={ `block-${ clientId }` } />
				<AnnouncementBarSection attributes={ { ...editorAttributes, _isEditor: true } } />
			</div>
		</>
	);
};

export default withSelect( ( select ) => {
	return {
		device: getEditorDevice( select ),
	};
} )( Edit );
