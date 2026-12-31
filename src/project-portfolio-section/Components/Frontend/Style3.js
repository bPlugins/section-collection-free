// Style 3 — Dark Glassmorphism Spotlight
// Self-contained dark navy preset (#0b1120).
// Frosted-glass cards; neon accent tag chips; gradient text project title.
// Radial glow on featured items; colour emission suppressed in Style.js.
import { __ } from '@wordpress/i18n';
import { useState } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import CategoryFilterPills from '../Common/CategoryFilterPills';
import TagChips from '../Common/TagChips';
import BottomCta from '../Common/BottomCta';
import { imagePlaceholderIcon, externalLinkIcon, featuredStarIcon } from '../../utils/icons';
import { safeHref } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style3 = ( { attributes } ) => {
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

	// Dark pill filter style
	const darkFilterPillStyle = {
		bg:          'rgba(255,255,255,0.06)',
		color:       'rgba(255,255,255,0.7)',
		activeBg:    accent,
		activeColor: '#ffffff',
	};

	const [ activeCategory, setActiveCategory ] = useState( 'all' );

	const filteredProjects = activeCategory === 'all'
		? projects
		: projects.filter( ( p ) => p.category === activeCategory );

	return (
		<section className="bpsc-pp-section bpsc-pp-style-3">
			{ /* Ambient glow */ }
			<div
				className="bpsc-pp-s3-glow"
				aria-hidden="true"
				style={ { background: `radial-gradient(ellipse 70% 50% at 50% 0%, color-mix(in srgb, ${ accent } 20%, transparent), transparent)` } }
			/>

			<div className="bpsc-pp-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pp-header--${ headerAlign } bpsc-pp-header--dark` }
				/>

				{ showFilter && (
					<CategoryFilterPills
						projects={ projects }
						activeCategory={ activeCategory }
						onSelect={ setActiveCategory }
						allLabel={ filter?.allLabel }
						accent={ accent }
						filterPillStyle={ darkFilterPillStyle }
					/>
				) }

				{ filteredProjects.length > 0 ? (
					<div className="bpsc-pp-grid">
						{ filteredProjects.map( ( project ) => {
							const itemAccent = cssColor( project?.accentColor ) || accent;
							const isFeat     = project?.isFeatured;

							return (
								<article
									key={ project.id || project.title }
									className={ `bpsc-pp-card bpsc-pp-s3-card${ isFeat ? ' bpsc-pp-s3-card--featured' : '' }` }
									style={ {
										'--bpsc-pp-item-accent': itemAccent,
										...( isFeat ? { boxShadow: `0 0 0 1px rgba(255,255,255,0.12), 0 0 32px color-mix(in srgb, ${ itemAccent } 25%, transparent)` } : {} ),
									} }
								>
									{ /* Image */ }
									<div className="bpsc-pp-card-img-wrap bpsc-pp-s3-img-wrap">
										{ project?.image?.url ? (
											<img
												src={ project.image.url }
												alt={ project.imageAlt || project.title || '' }
												className="bpsc-pp-card-img"
												loading="lazy"
											/>
										) : (
											<div className="bpsc-pp-s3-img-placeholder" aria-hidden="true">
												{ imagePlaceholderIcon }
											</div>
										) }

										{ /* Featured badge */ }
										{ showFeatured && isFeat && (
											<div
												className="bpsc-pp-featured-badge"
												style={ { backgroundColor: itemAccent } }
												aria-label={ __( 'Featured project', 'section-collection' ) }
											>
												{ featuredStarIcon }
												<span>{ __( 'Featured', 'section-collection' ) }</span>
											</div>
										) }

										{ /* Category chip */ }
										{ project?.category && (
											<div
												className="bpsc-pp-category-chip bpsc-pp-s3-category-chip"
												style={ { backgroundColor: `color-mix(in srgb, ${ itemAccent } 20%, rgba(0,0,0,0.5))`, color: itemAccent } }
											>
												{ project.category }
											</div>
										) }
									</div>

									{ /* Card body */ }
									<div className="bpsc-pp-card-body bpsc-pp-s3-card-body">
										{ ( showClient && project?.client ) || ( showYear && project?.year ) ? (
											<div className="bpsc-pp-card-meta bpsc-pp-s3-meta">
												{ showClient && project?.client && (
													<span className="bpsc-pp-card-client bpsc-pp-s3-client">{ project.client }</span>
												) }
												{ showYear && project?.year && (
													<span className="bpsc-pp-card-year bpsc-pp-s3-year">{ project.year }</span>
												) }
											</div>
										) : null }

										<h3
											className="bpsc-pp-card-title bpsc-pp-s3-title"
											style={ {
												background: `linear-gradient(135deg, #f1f5f9, color-mix(in srgb, ${ itemAccent } 80%, #ffffff))`,
												WebkitBackgroundClip: 'text',
												WebkitTextFillColor: 'transparent',
												backgroundClip: 'text',
											} }
										>
											{ project.title }
										</h3>

										{ showTags && project?.tags && (
											<TagChips
												tagsStr={ project.tags }
												extraClass="bpsc-pp-s3-tags"
											/>
										) }

										{ showDesc && project?.description && (
											<p className="bpsc-pp-card-description bpsc-pp-s3-desc">{ project.description }</p>
										) }

										{ ( showProjectLink || showCaseStudy ) && (
											<div className="bpsc-pp-card-links bpsc-pp-s3-links">
												{ showProjectLink && project?.projectUrl && (
													<a
														href={ safeHref( project.projectUrl ) }
														className="bpsc-pp-s3-link"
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
														className="bpsc-pp-s3-link bpsc-pp-s3-link--secondary"
														target={ project.caseStudyUrlNewTab ? '_blank' : '_self' }
														rel={ project.caseStudyUrlNewTab ? 'noopener noreferrer' : undefined }
													>
														{ project.caseStudyUrlLabel || __( 'Case Study', 'section-collection' ) }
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
					<p className="bpsc-pp-empty bpsc-pp-s3-empty">
						{ __( 'No projects in this category.', 'section-collection' ) }
					</p>
				) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style3;
