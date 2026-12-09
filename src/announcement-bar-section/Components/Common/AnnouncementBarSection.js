import Style1 from '../Frontend/Style1';
import Style2 from '../Frontend/Style2';
import Style3 from '../Frontend/Style3';
import Style4 from '../Frontend/Style4';
import Style5 from '../Frontend/Style5';

const AnnouncementBarSection = ( { attributes, onDismiss } ) => {
	const theme    = attributes?.themeStyle?.theme || 'style-1';
	const isEditor = !! attributes?._isEditor;

	const styleProps = { attributes, onDismiss, isEditor };

	return (
		<>
			{ 'style-1' === theme && <Style1 { ...styleProps } /> }
			{ 'style-2' === theme && <Style2 { ...styleProps } /> }
			{ 'style-3' === theme && <Style3 { ...styleProps } /> }
			{ 'style-4' === theme && <Style4 { ...styleProps } /> }
			{ 'style-5' === theme && <Style5 { ...styleProps } /> }
		</>
	);
};

export default AnnouncementBarSection;
