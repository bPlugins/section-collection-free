// Style 1 — Light Card Grid (Default)
// 3-column responsive white cards on pale background.
// Project image top (configurable aspect), then title + client + tag chips below.
// Hover lifts card with accent-colour top border.
// Category filter pills row above the grid (React useState).
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import ProjectCard from '../Common/ProjectCard';
import CategoryFilterPills from '../Common/CategoryFilterPills';
import BottomCta from '../Common/BottomCta';
import { cssColor } from '../../../utils/cssSafe';

const Style1 = ( { attributes } ) => {
	const {
		projects = [],
		elements,
		filter,
		accentColor,
		filterPillStyle,
		content,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#6366f1';
	const headerAlign = content?.headerAlign || 'center';
	const showFilter  = elements?.isCategoryFilter !== false && filter?.enabled !== false;

	const [ activeCategory, setActiveCategory ] = useState( 'all' );

	const filteredProjects = activeCategory === 'all'
		? projects
		: projects.filter( ( p ) => p.category === activeCategory );

	return (
		<section className="bpsc-pp-section bpsc-pp-style-1">
			<div className="bpsc-pp-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pp-header--${ headerAlign }` }
				/>

				{ showFilter && (
					<CategoryFilterPills
						projects={ projects }
						activeCategory={ activeCategory }
						onSelect={ setActiveCategory }
						allLabel={ filter?.allLabel }
						accent={ accent }
						filterPillStyle={ filterPillStyle }
					/>
				) }

				{ filteredProjects.length > 0 ? (
					<div className="bpsc-pp-grid">
						{ filteredProjects.map( ( project ) => (
							<ProjectCard
								key={ project.id || project.title }
								project={ project }
								attributes={ attributes }
								extraClass="bpsc-pp-s1-card"
							/>
						) ) }
					</div>
				) : (
					<p className="bpsc-pp-empty">
						{ __( 'No projects in this category.', 'section-collection' ) }
					</p>
				) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style1;
