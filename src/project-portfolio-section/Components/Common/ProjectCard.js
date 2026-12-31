// ProjectCard — renders a single project item.
// Shared across all five styles via style-specific class modifiers passed via extraClass.
import TagChips from './TagChips';
import { imagePlaceholderIcon, externalLinkIcon, featuredStarIcon } from '../../utils/icons';
import { safeHref } from '../../utils/functions';
import { __ } from '@wordpress/i18n';
import { cssColor } from '../../../utils/cssSafe';

const ProjectCard = ( { project, attributes, extraClass = '', overlayMode = false } ) => {
	const { elements, accentColor } = attributes;
	const accent = cssColor( accentColor?.color ) || '#6366f1';

	const showClient       = elements?.isClient       !== false;
	const showYear         = elements?.isYear         !== false;
	const showTags         = elements?.isTags         !== false;
	const showDescription  = elements?.isDescription  !== false;
	const showProjectLink  = elements?.isProjectLink  !== false;
	const showCaseStudy    = elements?.isCaseStudyLink !== false;
	const showFeatured     = elements?.isFeaturedBadge !== false;
	const showOverlay      = elements?.isHoverOverlay  !== false;

	const itemAccent = cssColor( project?.accentColor ) || accent;

	const cardImage = project?.image?.url ? (
		<img
			src={ project.image.url }
			alt={ project.imageAlt || project.title || '' }
			className="bpsc-pp-card-img"
			loading="lazy"
		/>
	) : (
		<div className="bpsc-pp-card-img-placeholder" aria-hidden="true">
			{ imagePlaceholderIcon }
		</div>
	);

	return (
		<article
			className={ `bpsc-pp-card ${ extraClass }` }
			style={ { '--bpsc-pp-item-accent': itemAccent } }
		>
			{ /* Image wrapper */ }
			<div className="bpsc-pp-card-img-wrap">
				{ cardImage }

				{ /* Hover overlay */ }
				{ showOverlay && ! overlayMode && (
					<div className="bpsc-pp-card-overlay" aria-hidden="true">
						<div className="bpsc-pp-card-overlay-inner">
							{ showTags && project?.tags && (
								<TagChips
									tagsStr={ project.tags }
									extraClass="bpsc-pp-card-overlay-tags"
								/>
							) }
							{ showProjectLink && project?.projectUrl && (
								<a
									href={ safeHref( project.projectUrl ) }
									className="bpsc-pp-card-overlay-link"
									target={ project.projectUrlNewTab ? '_blank' : '_self' }
									rel={ project.projectUrlNewTab ? 'noopener noreferrer' : undefined }
									aria-label={ project.projectUrlLabel || __( 'View Project', 'section-collection' ) }
								>
									{ externalLinkIcon }
								</a>
							) }
						</div>
					</div>
				) }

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

				{ /* Category chip on image */ }
				{ project?.category && (
					<div className="bpsc-pp-category-chip">
						{ project.category }
					</div>
				) }
			</div>

			{ /* Card body */ }
			<div className="bpsc-pp-card-body">
				{ /* Meta row: client + year */ }
				{ ( showClient && project?.client ) || ( showYear && project?.year ) ? (
					<div className="bpsc-pp-card-meta">
						{ showClient && project?.client && (
							<span className="bpsc-pp-card-client">{ project.client }</span>
						) }
						{ showYear && project?.year && (
							<span className="bpsc-pp-card-year">{ project.year }</span>
						) }
					</div>
				) : null }

				{ /* Title */ }
				<h3 className="bpsc-pp-card-title">{ project?.title }</h3>

				{ /* Tag chips (below title, not overlay) */ }
				{ showTags && ! overlayMode && project?.tags && (
					<TagChips tagsStr={ project.tags } />
				) }

				{ /* Description */ }
				{ showDescription && project?.description && (
					<p className="bpsc-pp-card-description">{ project.description }</p>
				) }

				{ /* Links row */ }
				{ ( showProjectLink || showCaseStudy ) && (
					<div className="bpsc-pp-card-links">
						{ showProjectLink && project?.projectUrl && (
							<a
								href={ safeHref( project.projectUrl ) }
								className="bpsc-pp-card-link bpsc-pp-card-link--primary"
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
								className="bpsc-pp-card-link bpsc-pp-card-link--secondary"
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
};

export default ProjectCard;
