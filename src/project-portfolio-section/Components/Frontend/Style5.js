// Style 5 — Featured Spotlight + Compact Grid
// The first item with isFeatured: true renders as a full-width two-column hero card.
// Remaining items render in a compact 4-col mini-card grid below.
// Pattern used on Linear, Vercel, and Framer showcases.
import { __ } from '@wordpress/i18n';
import SectionHeader from '../Common/SectionHeader';
import TagChips from '../Common/TagChips';
import BottomCta from '../Common/BottomCta';
import ProjectCard from '../Common/ProjectCard';
import { imagePlaceholderIcon, externalLinkIcon, featuredStarIcon } from '../../utils/icons';
import { safeHref } from '../../utils/functions';
import { cssColor } from '../../../utils/cssSafe';

const Style5 = ( { attributes } ) => {
	const {
		projects = [],
		elements,
		accentColor,
		content,
	} = attributes;

	const accent      = cssColor( accentColor?.color ) || '#6366f1';
	const headerAlign = content?.headerAlign || 'center';

	const showClient  = elements?.isClient   !== false;
	const showYear    = elements?.isYear     !== false;
	const showTags    = elements?.isTags     !== false;
	const showDesc    = elements?.isDescription !== false;
	const showProjectLink = elements?.isProjectLink !== false;
	const showCaseStudy   = elements?.isCaseStudyLink !== false;
	const showFeatured    = elements?.isFeaturedBadge !== false;

	// Featured hero — first item flagged isFeatured, or first item as fallback
	const heroProject   = projects.find( ( p ) => p.isFeatured ) || projects[ 0 ];
	const compactProjects = projects.filter( ( p ) => p !== heroProject );

	if ( ! heroProject ) {
		return (
			<section className="bpsc-pp-section bpsc-pp-style-5">
				<div className="bpsc-pp-container">
					<SectionHeader attributes={ attributes } extraClass={ `bpsc-pp-header--${ headerAlign }` } />
					<p style={ { textAlign: 'center', color: '#6b7280' } }>
						{ __( 'Add projects to get started.', 'section-collection' ) }
					</p>
				</div>
			</section>
		);
	}

	const heroAccent = cssColor( heroProject?.accentColor ) || accent;

	return (
		<section className="bpsc-pp-section bpsc-pp-style-5">
			<div className="bpsc-pp-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-pp-header--${ headerAlign }` }
				/>

				{ /* Hero / Featured Card */ }
				<article
					className="bpsc-pp-s5-hero bpsc-pp-card"
					style={ {
						'--bpsc-pp-item-accent': heroAccent,
						borderTopColor: heroAccent,
					} }
				>
					{ /* Left: large image */ }
					<div className="bpsc-pp-s5-hero-img-col">
						<div className="bpsc-pp-s5-hero-img-wrap">
							{ heroProject?.image?.url ? (
								<img
									src={ heroProject.image.url }
									alt={ heroProject.imageAlt || heroProject.title || '' }
									className="bpsc-pp-s5-hero-img"
									loading="eager"
								/>
							) : (
								<div className="bpsc-pp-s5-hero-img-placeholder" aria-hidden="true">
									{ imagePlaceholderIcon }
								</div>
							) }
						</div>
					</div>

					{ /* Right: metadata */ }
					<div className="bpsc-pp-s5-hero-meta">
						{ /* Eyebrow: category + year */ }
						<div className="bpsc-pp-s5-hero-eyebrow">
							{ heroProject?.category && (
								<span
									className="bpsc-pp-s5-hero-category"
									style={ { backgroundColor: `color-mix(in srgb, ${ heroAccent } 12%, transparent)`, color: heroAccent } }
								>
									{ heroProject.category }
								</span>
							) }
							{ showYear && heroProject?.year && (
								<span className="bpsc-pp-s5-hero-year">{ heroProject.year }</span>
							) }
							{ showFeatured && (
								<span
									className="bpsc-pp-s5-featured-chip"
									style={ { backgroundColor: heroAccent } }
								>
									{ featuredStarIcon }
									{ __( 'Featured', 'section-collection' ) }
								</span>
							) }
						</div>

						<h2 className="bpsc-pp-s5-hero-title">{ heroProject.title }</h2>

						{ showClient && heroProject?.client && (
							<p className="bpsc-pp-s5-hero-client">{ heroProject.client }</p>
						) }

						{ showTags && heroProject?.tags && (
							<TagChips tagsStr={ heroProject.tags } extraClass="bpsc-pp-s5-hero-tags" />
						) }

						{ showDesc && heroProject?.description && (
							<p className="bpsc-pp-s5-hero-description">{ heroProject.description }</p>
						) }

						{ ( showProjectLink || showCaseStudy ) && (
							<div className="bpsc-pp-s5-hero-links">
								{ showProjectLink && heroProject?.projectUrl && (
									<a
										href={ safeHref( heroProject.projectUrl ) }
										className="bpsc-pp-s5-hero-link bpsc-pp-s5-hero-link--primary"
										target={ heroProject.projectUrlNewTab ? '_blank' : '_self' }
										rel={ heroProject.projectUrlNewTab ? 'noopener noreferrer' : undefined }
										style={ { backgroundColor: heroAccent } }
									>
										{ heroProject.projectUrlLabel || __( 'View Project', 'section-collection' ) }
										{ externalLinkIcon }
									</a>
								) }
								{ showCaseStudy && heroProject?.caseStudyUrl && (
									<a
										href={ safeHref( heroProject.caseStudyUrl ) }
										className="bpsc-pp-s5-hero-link bpsc-pp-s5-hero-link--secondary"
										target={ heroProject.caseStudyUrlNewTab ? '_blank' : '_self' }
										rel={ heroProject.caseStudyUrlNewTab ? 'noopener noreferrer' : undefined }
									>
										{ heroProject.caseStudyUrlLabel || __( 'Read Case Study', 'section-collection' ) }
									</a>
								) }
							</div>
						) }
					</div>
				</article>

				{ /* Compact project grid */ }
				{ compactProjects.length > 0 && (
					<div className="bpsc-pp-s5-compact-grid">
						{ compactProjects.map( ( project ) => (
							<ProjectCard
								key={ project.id || project.title }
								project={ project }
								attributes={ attributes }
								extraClass="bpsc-pp-s5-compact-card"
							/>
						) ) }
					</div>
				) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style5;
