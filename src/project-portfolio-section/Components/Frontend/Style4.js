// Style 4 — Editorial Horizontal List
// Full-width rows: large project image left (40% width), metadata + description right.
// Year chip and client in small caps above the title.
// Category filter uses a compact horizontal tab row (not pill buttons).
// Clean editorial layout for studios with 4–8 hero projects.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import TagChips from '../Common/TagChips';
import BottomCta from '../Common/BottomCta';
import { imagePlaceholderIcon, externalLinkIcon, featuredStarIcon } from '../../utils/icons';
import { safeHref, deriveCategories } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style4 = ( { attributes } ) => {
	const {
		projects = [],
		elements,
		filter,
		accentColor,
		content,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#6366f1';
	const headerAlign = content?.headerAlign || 'center';
	const showFilter  = elements?.isCategoryFilter !== false && filter?.enabled !== false;
	const showClient  = elements?.isClient  !== false;
	const showYear    = elements?.isYear    !== false;
	const showTags    = elements?.isTags    !== false;
	const showDesc    = elements?.isDescription !== false;
	const showProjectLink = elements?.isProjectLink !== false;
	const showCaseStudy   = elements?.isCaseStudyLink !== false;
	const showFeatured    = elements?.isFeaturedBadge !== false;

	const categories = deriveCategories( projects );
	const [ activeCategory, setActiveCategory ] = useState( 'all' );

	const filteredProjects = activeCategory === 'all'
		? projects
		: projects.filter( ( p ) => p.category === activeCategory );

	return (
		<section className="bpsc-pp-section bpsc-pp-style-4">
			<div className="bpsc-pp-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pp-header--${ headerAlign }` }
				/>

				{ /* Horizontal tab-style filter */ }
				{ showFilter && categories.length > 0 && (
					<nav
						className="bpsc-pp-s4-filter-tabs"
						aria-label={ __( 'Filter projects by category', 'section-collection' ) }
					>
						<button
							type="button"
							className={ `bpsc-pp-s4-tab${ activeCategory === 'all' ? ' bpsc-pp-s4-tab--active' : '' }` }
							onClick={ () => setActiveCategory( 'all' ) }
							aria-pressed={ activeCategory === 'all' }
							style={ activeCategory === 'all' ? { borderBottomColor: accent, color: accent } : {} }
						>
							{ filter?.allLabel || __( 'All', 'section-collection' ) }
						</button>
						{ categories.map( ( cat ) => (
							<button
								key={ cat }
								type="button"
								className={ `bpsc-pp-s4-tab${ activeCategory === cat ? ' bpsc-pp-s4-tab--active' : '' }` }
								onClick={ () => setActiveCategory( cat ) }
								aria-pressed={ activeCategory === cat }
								style={ activeCategory === cat ? { borderBottomColor: accent, color: accent } : {} }
							>
								{ cat }
							</button>
						) ) }
					</nav>
				) }

				{ filteredProjects.length > 0 ? (
					<div className="bpsc-pp-s4-list">
						{ filteredProjects.map( ( project, idx ) => {
							const itemAccent = cssColor( project?.accentColor ) || accent;
							return (
								<article
									key={ project.id || project.title }
									className="bpsc-pp-s4-row"
									style={ { '--bpsc-pp-item-accent': itemAccent } }
								>
									{ /* Image — left column (40%) */ }
									<div className="bpsc-pp-s4-img-col">
										<div className="bpsc-pp-s4-img-wrap">
											{ project?.image?.url ? (
												<img
													src={ project.image.url }
													alt={ project.imageAlt || project.title || '' }
													className="bpsc-pp-s4-img"
													loading="lazy"
												/>
											) : (
												<div className="bpsc-pp-s4-img-placeholder" aria-hidden="true">
													{ imagePlaceholderIcon }
												</div>
											) }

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

									{ /* Metadata — right column (60%) */ }
									<div className="bpsc-pp-s4-meta-col">
										{ /* Row index + client + year in small caps */ }
										<div className="bpsc-pp-s4-eyebrow">
											<span className="bpsc-pp-s4-index" style={ { color: itemAccent } }>
												{ String( idx + 1 ).padStart( 2, '0' ) }
											</span>
											{ showClient && project?.client && (
												<span className="bpsc-pp-s4-client">{ project.client }</span>
											) }
											{ showYear && project?.year && (
												<span
													className="bpsc-pp-s4-year-chip"
													style={ { borderColor: `color-mix(in srgb, ${ itemAccent } 40%, transparent)`, color: itemAccent } }
												>
													{ project.year }
												</span>
											) }
											{ project?.category && (
												<span className="bpsc-pp-s4-category">{ project.category }</span>
											) }
										</div>

										<h3 className="bpsc-pp-s4-title">{ project.title }</h3>

										{ showTags && project?.tags && (
											<TagChips tagsStr={ project.tags } extraClass="bpsc-pp-s4-tags" />
										) }

										{ showDesc && project?.description && (
											<p className="bpsc-pp-s4-description">{ project.description }</p>
										) }

										{ ( showProjectLink || showCaseStudy ) && (
											<div className="bpsc-pp-s4-links">
												{ showProjectLink && project?.projectUrl && (
													<a
														href={ safeHref( project.projectUrl ) }
														className="bpsc-pp-s4-link"
														target={ project.projectUrlNewTab ? '_blank' : '_self' }
														rel={ project.projectUrlNewTab ? 'noopener noreferrer' : undefined }
														style={ { color: itemAccent } }
													>
														{ project.projectUrlLabel || __( 'View Project', 'section-collection' ) }
														{ externalLinkIcon }
													</a>
												) }
												{ showCaseStudy && project?.caseStudyUrl && (
													<a
														href={ safeHref( project.caseStudyUrl ) }
														className="bpsc-pp-s4-link bpsc-pp-s4-link--secondary"
														target={ project.caseStudyUrlNewTab ? '_blank' : '_self' }
														rel={ project.caseStudyUrlNewTab ? 'noopener noreferrer' : undefined }
													>
														{ project.caseStudyUrlLabel || __( 'Read Case Study', 'section-collection' ) }
													</a>
												) }
											</div>
										) }
									</div>
								</article>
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

export default Style4;
