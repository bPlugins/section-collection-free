// Style 3 — Underline Tabs + Full-Width Screenshot Below
// Minimal editorial style: tabs as text links with animated underline indicator
// that slides on change. Centred tab row, full-width screenshot card below.
// Full ARIA tablist with ArrowLeft/ArrowRight keyboard navigation.
import { __ } from '@wordpress/i18n';
import { useState, useRef, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import PanelContent from '../Common/PanelContent';
import PanelImage from '../Common/PanelImage';
import BottomCta from '../Common/BottomCta';

const Style3 = ( { attributes } ) => {
	const { tabs = [], defaultActiveTab = 0, content } = attributes;
	const headerAlign = content?.headerAlign || 'center';

	const [ activeIdx, setActiveIdx ] = useState( defaultActiveTab );
	const tabRefs = useRef( [] );

	const handleKeyDown = useCallback( ( e ) => {
		if ( e.key === 'ArrowRight' ) {
			e.preventDefault();
			const next = ( activeIdx + 1 ) % tabs.length;
			setActiveIdx( next );
			tabRefs.current[ next ]?.focus();
		} else if ( e.key === 'ArrowLeft' ) {
			e.preventDefault();
			const prev = ( activeIdx - 1 + tabs.length ) % tabs.length;
			setActiveIdx( prev );
			tabRefs.current[ prev ]?.focus();
		} else if ( e.key === 'Home' ) {
			e.preventDefault();
			setActiveIdx( 0 );
			tabRefs.current[ 0 ]?.focus();
		} else if ( e.key === 'End' ) {
			e.preventDefault();
			const last = tabs.length - 1;
			setActiveIdx( last );
			tabRefs.current[ last ]?.focus();
		}
	}, [ activeIdx, tabs.length ] );

	return (
		<section className="bpsc-tfs-section bpsc-tfs-style-3">
			<div className="bpsc-tfs-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-tfs-header--${ headerAlign }` }
				/>

				{ /* Underline tab row */ }
				<div className="bpsc-tfs-s3-tabrow-wrap">
					<div
						className="bpsc-tfs-tablist bpsc-tfs-tablist--underline"
						role="tablist"
						aria-label={ __( 'Feature tabs', 'section-collection' ) }
						onKeyDown={ handleKeyDown }
					>
						{ tabs.map( ( tab, idx ) => {
							const tabId   = `bpsc-tfs-s3-tab-${ idx }`;
							const panelId = `bpsc-tfs-s3-panel-${ idx }`;
							const isActive = idx === activeIdx;

							return (
								<button
									key={ tab.id || idx }
									type="button"
									id={ tabId }
									role="tab"
									aria-selected={ isActive }
									aria-controls={ panelId }
									tabIndex={ isActive ? 0 : -1 }
									className={ `bpsc-tfs-tab bpsc-tfs-tab--underline ${ isActive ? 'is-active' : '' }` }
									ref={ ( el ) => { tabRefs.current[ idx ] = el; } }
									onClick={ () => setActiveIdx( idx ) }
								>
									<span className="bpsc-tfs-tab-label">{ tab.tabLabel }</span>
									{ tab.badge && (
										<span className="bpsc-tfs-tab-badge">{ tab.badge }</span>
									) }
								</button>
							);
						} ) }
					</div>
				</div>

				{ /* Full-width screenshot + copy panels */ }
				{ tabs.map( ( tab, idx ) => {
					const tabId   = `bpsc-tfs-s3-tab-${ idx }`;
					const panelId = `bpsc-tfs-s3-panel-${ idx }`;
					const isActive = idx === activeIdx;

					return (
						<div
							key={ tab.id || idx }
							id={ panelId }
							role="tabpanel"
							aria-labelledby={ tabId }
							className={ `bpsc-tfs-tabpanel bpsc-tfs-s3-panel ${ isActive ? 'is-active' : '' }` }
							hidden={ ! isActive }
						>
							{ /* Copy row above image */ }
							<div className="bpsc-tfs-s3-copy-row">
								<PanelContent tab={ tab } attributes={ attributes } />
							</div>
							{ /* Full-width image card */ }
							<div className="bpsc-tfs-s3-img-card">
								<PanelImage tab={ tab } attributes={ attributes } />
							</div>
						</div>
					);
				} ) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style3;
