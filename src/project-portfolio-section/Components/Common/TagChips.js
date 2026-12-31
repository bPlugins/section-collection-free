// TagChips — renders the tags string as inline chip pills.
// Tags are stored as a comma-separated string in project.tags.
import { __ } from '@wordpress/i18n';
import { parseTags } from '../../utils/functions';

const TagChips = ( { tagsStr, extraClass = '' } ) => {
	const tags = parseTags( tagsStr );

	if ( ! tags.length ) return null;

	return (
		<div className={ `bpsc-pp-tag-chips ${ extraClass }` } aria-label={ __( 'Project tags', 'section-collection' ) }>
			{ tags.map( ( tag, i ) => (
				<span key={ i } className="bpsc-pp-tag-chip">
					{ tag }
				</span>
			) ) }
		</div>
	);
};

export default TagChips;
