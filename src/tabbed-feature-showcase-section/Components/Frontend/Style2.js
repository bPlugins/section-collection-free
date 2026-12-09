// Style 2 — Dark Glassmorphism Vertical Tabs
// Self-contained dark navy preset. Vertical icon+label tab list on the left,
// frosted-glass panel on the right. Neon accent active indicator line.
// Full ARIA tablist with ArrowUp/ArrowDown keyboard navigation (vertical orientation).
import { __ } from '@wordpress/i18n';
import { useState, useRef, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import PanelContent from '../Common/PanelContent';
import PanelImage from '../Common/PanelImage';
import BottomCta from '../Common/BottomCta';
import { tabIcons } from '../../utils/icons';

const Style2 = ( { attributes } ) => {
	const { tabs = [], defaultActiveTab = 0, content } = attributes;
	const headerAlign = content?.headerAlign || 'center';

	const [ activeIdx, setActiveIdx ] = useState( defaultActiveTab );
	const tabRefs = useRef( [] );

	const handleKeyDown = useCallback( ( e ) => {
		if ( e.key === 'ArrowDown' ) {
			e.preventDefault();
			const next = ( activeIdx + 1 ) % tabs.length;
			setActiveIdx( next );
			tabRefs.current[ next ]?.focus();
		} else if ( e.key === 'ArrowUp' ) {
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
		<section className="bpsc-tfs-section bpsc-tfs-style-2">
			<div className="bpsc-tfs-s2-glow" aria-hidden="true" />
			<div className="bpsc-tfs-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-tfs-header--${ headerAlign } bpsc-tfs-header--dark` }
				/>

				<div className="bpsc-tfs-s2-layout">
					{ /* Vertical tab list (left) */ }
					<div
						className="bpsc-tfs-tablist bpsc-tfs-tablist--vertical"
						role="tablist"
						aria-label={ __( 'Feature tabs', 'section-collection' ) }
						aria-orientation="vertical"
						onKeyDown={ handleKeyDown }
					>
						{ tabs.map( ( tab, idx ) => {
							const tabId    = `bpsc-tfs-s2-tab-${ idx }`;
							const panelId  = `bpsc-tfs-s2-panel-${ idx }`;
							const isActive = idx === activeIdx;
							const TabIcon  = tabIcons[ tab.tabIcon ] || null;

							return (
								<button
									key={ tab.id || idx }
									type="button"
									id={ tabId }
									role="tab"
									aria-selected={ isActive }
									aria-controls={ panelId }
									tabIndex={ isActive ? 0 : -1 }
									className={ `bpsc-tfs-tab bpsc-tfs-tab--vertical ${ isActive ? 'is-active' : '' }` }
									ref={ ( el ) => { tabRefs.current[ idx ] = el; } }
									onClick={ () => setActiveIdx( idx ) }
								>
									{ TabIcon && (
										<span className="bpsc-tfs-tab-icon" aria-hidden="true">
											{ TabIcon }
										</span>
									) }
									<span className="bpsc-tfs-tab-label">{ tab.tabLabel }</span>
									{ tab.badge && (
										<span className="bpsc-tfs-tab-badge">{ tab.badge }</span>
									) }
								</button>
							);
						} ) }
					</div>

					{ /* Panel (right) */ }
					<div className="bpsc-tfs-s2-panel-wrap">
						{ tabs.map( ( tab, idx ) => {
							const tabId   = `bpsc-tfs-s2-tab-${ idx }`;
							const panelId = `bpsc-tfs-s2-panel-${ idx }`;
							const isActive = idx === activeIdx;

							return (
								<div
									key={ tab.id || idx }
									id={ panelId }
									role="tabpanel"
									aria-labelledby={ tabId }
									className={ `bpsc-tfs-tabpanel bpsc-tfs-s2-panel ${ isActive ? 'is-active' : '' }` }
									hidden={ ! isActive }
								>
									<div className="bpsc-tfs-panel-inner bpsc-tfs-panel-inner--stacked">
										<div className="bpsc-tfs-panel-text">
											<PanelContent tab={ tab } attributes={ attributes } />
										</div>
										<div className="bpsc-tfs-panel-visual">
											<PanelImage tab={ tab } attributes={ attributes } />
										</div>
									</div>
								</div>
							);
						} ) }
					</div>
				</div>

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style2;
