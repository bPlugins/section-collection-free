import Style1 from '../Frontend/Style1';
import Style2 from '../Frontend/Style2';
import Style3 from '../Frontend/Style3';
import Style4 from '../Frontend/Style4';
import Style5 from '../Frontend/Style5';

const TabbedFeatureShowcaseSection = ( { attributes } ) => {
	const { themeStyle } = attributes;
	const theme = themeStyle?.theme || 'style-1';

	return (
		<>
			{ 'style-1' === theme && <Style1 attributes={ attributes } /> }
			{ 'style-2' === theme && <Style2 attributes={ attributes } /> }
			{ 'style-3' === theme && <Style3 attributes={ attributes } /> }
			{ 'style-4' === theme && <Style4 attributes={ attributes } /> }
			{ 'style-5' === theme && <Style5 attributes={ attributes } /> }
		</>
	);
};

export default TabbedFeatureShowcaseSection;
