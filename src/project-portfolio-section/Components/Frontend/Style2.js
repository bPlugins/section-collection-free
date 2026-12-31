// Style 2 — Masonry with Overlay
// CSS column-count masonry (variable-height images).
// On hover a dark gradient scrim slides up from the bottom revealing title, tags, and links.
// Cinematic overlay pattern — Awwwards portfolio feel.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import CategoryFilterPills from '../Common/CategoryFilterPills';
import TagChips from '../Common/TagChips';
import BottomCta from '../Common/BottomCta';
import { imagePlaceholderIcon, externalLinkIcon, featuredStarIcon } from '../../utils/icons';
import { safeHref } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style2 = ( { attributes } ) => {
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
	const showClient  = elements?.isClient  !== false;
	const showYear    = elements?.isYear    !== false;
	const showTags    = elements?.isTags    !== false;
	const showProjectLink = elements?.isProjectLink !== false;
	const showCaseStudy   = elements?.isCaseStudyLink !== false;
	const showFeatured    = elements?.isFeaturedBadge !== false;

	const [ activeCategory, setActiveCategory ] = useState( 'all' );

	const filteredProjects = activeCategory === 'all'
		? projects
		: projects.filter( ( p ) => p.category === activeCategory );

	return (
		<section className="bpsc-pp-section bpsc-pp-style-2">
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
					<div className="bpsc-pp-masonry">
						{ filteredProjects.map( ( project ) => {
							const itemAccent = cssColor( project?.accentColor ) || accent;
							return (
								<div
									key={ project.id || project.title }
									className="bpsc-pp-masonry-item"
									style={ { '--bpsc-pp-item-accent': itemAccent } }
								>
									{ /* Image */ }
									<div className="bpsc-pp-masonry-img-wrap">
										{ project?.image?.url ? (
											<img
												src={ project.image.url }
												alt={ project.imageAlt || project.title || '' }
												className="bpsc-pp-masonry-img"
												loading="lazy"
											/>
										) : (
											<div className="bpsc-pp-masonry-img-placeholder" aria-hidden="true">
												{ imagePlaceholderIcon }
											</div>
										) }

										{ /* Gradient overlay — slides up on hover */ }
										<div className="bpsc-pp-masonry-overlay">
											<div className="bpsc-pp-masonry-overlay-content">
												{ /* Category + year row */ }
												<div className="bpsc-pp-masonry-overlay-meta">
													{ project?.category && (
														<span
															className="bpsc-pp-masonry-category"
															style={ { backgroundColor: `color-mix(in srgb, ${ itemAccent } 90%, #000000)` } }
														>
															{ project.category }
														</span>
													) }
													{ showYear && project?.year && (
														<span className="bpsc-pp-masonry-year">{ project.year }</span>
													) }
												</div>

												<h3 className="bpsc-pp-masonry-title">{ project.title }</h3>

												{ showClient && project?.client && (
													<p className="bpsc-pp-masonry-client">{ project.client }</p>
												) }

												{ showTags && project?.tags && (
													<TagChips
														tagsStr={ project.tags }
														extraClass="bpsc-pp-masonry-tags"
													/>
												) }

												{ ( showProjectLink || showCaseStudy ) && (
													<div className="bpsc-pp-masonry-links">
														{ showProjectLink && project?.projectUrl && (
															<a
																href={ safeHref( project.projectUrl ) }
																className="bpsc-pp-masonry-link"
																target={ project.projectUrlNewTab ? '_blank' : '_self' }
																rel={ project.projectUrlNewTab ? 'noopener noreferrer' : undefined }
																style={ { backgroundColor: itemAccent } }
															>
																{ project.projectUrlLabel || __( 'View Project', 'section-collection' ) }
																{ externalLinkIcon }
															</a>
														) }
														{ showCaseStudy && project?.caseStudyUrl && (
															<a
																href={ safeHref( project.caseStudyUrl ) }
																className="bpsc-pp-masonry-link bpsc-pp-masonry-link--ghost"
																target={ project.caseStudyUrlNewTab ? '_blank' : '_self' }
																rel={ project.caseStudyUrlNewTab ? 'noopener noreferrer' : undefined }
															>
																{ project.caseStudyUrlLabel || __( 'Case Study', 'section-collection' ) }
															</a>
														) }
													</div>
												) }
											</div>
										</div>

										{ /* Featured badge */ }
										{ showFeatured && project?.isFeatured && (
											<div
												className="bpsc-pp-featured-badge"
												style={ { backgroundColor: itemAccent } }
												aria-label={ __( 'Featured project', 'section-collection' ) }
											>
												{ featuredStarIcon }
												<span>{ __( 'Featured', 'section-collection' ) }</span>
											</div>
										) }
									</div>
								</div>
							);
						} ) }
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

export default Style2;
