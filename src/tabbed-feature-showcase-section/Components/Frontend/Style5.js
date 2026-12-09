// Style 5 — Numbered Steps + Scrollytelling Panel
// Numbered step list on the left scrolls user through panels.
// IntersectionObserver activates the matching screenshot on the right.
// Clicking a step also activates that panel.
// Style 5 is scrollytelling — no tab interaction, scroll-driven.
// Respects prefers-reduced-motion: reduce.
import { __ } from '@wordpress/i18n';
import { useState, useRef, useEffect, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import PanelContent from '../Common/PanelContent';
import PanelImage from '../Common/PanelImage';
import BottomCta from '../Common/BottomCta';

const Style5 = ( { attributes } ) => {
	const { tabs = [], defaultActiveTab = 0, content } = attributes;
	const headerAlign = content?.headerAlign || 'center';

	const [ activeIdx, setActiveIdx ] = useState( defaultActiveTab );
	const stepRefs  = useRef( [] );
	const sectionRef = useRef( null );
	// While a clicked step scrolls into view, other steps pass through the watch zone;
	// ignore them until the scroll settles so the clicked step stays active.
	const clickLock = useRef( 0 );
	const prefersReducedMotion = useRef(
		typeof window !== 'undefined'
			? window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches
			: false
	);

	// IntersectionObserver: watch step sentinels and activate matching panel
	useEffect( () => {
		if ( prefersReducedMotion.current ) return;

		const observers = [];

		stepRefs.current.forEach( ( stepEl, idx ) => {
			if ( ! stepEl ) return;

			const observer = new IntersectionObserver(
				( entries ) => {
					entries.forEach( ( entry ) => {
						if ( entry.isIntersecting && Date.now() > clickLock.current ) {
							setActiveIdx( idx );
						}
					} );
				},
				{
					rootMargin: '-30% 0px -50% 0px',
					threshold: 0,
				}
			);

			observer.observe( stepEl );
			observers.push( observer );
		} );

		return () => {
			observers.forEach( ( obs ) => obs.disconnect() );
		};
	}, [ tabs.length ] );

	const handleStepClick = useCallback( ( idx ) => {
		setActiveIdx( idx );
		clickLock.current = Date.now() + 1200;
		if ( stepRefs.current[ idx ] ) {
			const behavior = prefersReducedMotion.current ? 'auto' : 'smooth';
			stepRefs.current[ idx ].scrollIntoView( { behavior, block: 'center' } );
		}
	}, [] );

	return (
		<section
			className="bpsc-tfs-section bpsc-tfs-style-5"
			ref={ sectionRef }
		>
			<div className="bpsc-tfs-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-tfs-header--${ headerAlign }` }
				/>

				<div className="bpsc-tfs-s5-layout">
					{ /* Left — numbered step list */ }
					<div className="bpsc-tfs-s5-steps">
						{ tabs.map( ( tab, idx ) => {
							const isActive = idx === activeIdx;

							return (
								<div
									key={ tab.id || idx }
									ref={ ( el ) => { stepRefs.current[ idx ] = el; } }
									className={ `bpsc-tfs-s5-step ${ isActive ? 'is-active' : '' }` }
									onClick={ () => handleStepClick( idx ) }
									role="button"
									tabIndex={ 0 }
									onKeyDown={ ( e ) => {
										if ( e.key === 'Enter' || e.key === ' ' ) {
											e.preventDefault();
											handleStepClick( idx );
										}
									} }
									aria-label={ `${ __( 'Step', 'section-collection' ) } ${ idx + 1 }: ${ tab.tabLabel }` }
									aria-pressed={ isActive }
								>
									<div className="bpsc-tfs-s5-step-number">
										<span>{ idx + 1 }</span>
									</div>
									<div className="bpsc-tfs-s5-step-content">
										<h3 className="bpsc-tfs-s5-step-label">{ tab.tabLabel }</h3>
										{ tab.panelDescription && (
											<p className="bpsc-tfs-s5-step-desc">{ tab.panelDescription }</p>
										) }
									</div>
								</div>
							);
						} ) }
					</div>

					{ /* Right — sticky screenshot panel */ }
					<div className="bpsc-tfs-s5-sticky-wrap">
						<div className="bpsc-tfs-s5-visual-stack">
							{ tabs.map( ( tab, idx ) => {
								const isActive = idx === activeIdx;

								return (
									<div
										key={ tab.id || idx }
										className={ `bpsc-tfs-s5-visual ${ isActive ? 'is-active' : '' } ${ prefersReducedMotion.current ? 'no-motion' : '' }` }
										aria-hidden={ ! isActive }
									>
										<PanelImage tab={ tab } attributes={ attributes } />
										{ tab.panelTitle && (
											<p className="bpsc-tfs-s5-visual-label">{ tab.panelTitle }</p>
										) }
									</div>
								);
							} ) }
						</div>
					</div>
				</div>

				{ /* Below layout — full panel content for active tab */ }
				{ tabs[ activeIdx ] && (
					<div className="bpsc-tfs-s5-bottom-content">
						<PanelContent tab={ tabs[ activeIdx ] } attributes={ attributes } />
					</div>
				) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style5;
