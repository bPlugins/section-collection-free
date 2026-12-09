import Style1 from '../Frontend/Style1';
import Style2 from '../Frontend/Style2';
import Style3 from '../Frontend/Style3';
import Style4 from '../Frontend/Style4';
import Style5 from '../Frontend/Style5';

const NewsletterSection = ( props ) => {
	const theme = props.attributes?.themeStyle?.theme || 'style-1';

	return (
		<>
			{ 'style-1' === theme && <Style1 { ...props } /> }
			{ 'style-2' === theme && <Style2 { ...props } /> }
			{ 'style-3' === theme && <Style3 { ...props } /> }
			{ 'style-4' === theme && <Style4 { ...props } /> }
			{ 'style-5' === theme && <Style5 { ...props } /> }
		</>
	);
};

export default NewsletterSection;
