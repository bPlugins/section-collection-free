// Style 4 — Icon Cards Tab Row + Split Panel
// Each tab is a small card (icon top, label below, optional badge).
// Active card elevates with shadow + accent border.
// Panel below is split copy + screenshot (layout follows panelLayout attribute).
// Full ARIA tablist with ArrowLeft/ArrowRight keyboard navigation.
import { __ } from '@wordpress/i18n';
import { useState, useRef, useCallback } from '@wordpress/element';
import SectionHeader from '../Common/SectionHeader';
import PanelContent from '../Common/PanelContent';
import PanelImage from '../Common/PanelImage';
import BottomCta from '../Common/BottomCta';
import { tabIcons } from '../../utils/icons';

const Style4 = ( { attributes } ) => {
	const { tabs = [], defaultActiveTab = 0, panelLayout, content } = attributes;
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

	const imageOnRight = panelLayout !== 'image-left';

	return (
		<section className="bpsc-tfs-section bpsc-tfs-style-4">
			<div className="bpsc-tfs-container">
				<SectionHeader
					attributes={ attributes }
					extraClass={ `bpsc-tfs-header--${ headerAlign }` }
				/>

				{ /* Icon card tab row */ }
				<div
					className="bpsc-tfs-tablist bpsc-tfs-tablist--cards"
					role="tablist"
					aria-label={ __( 'Feature tabs', 'section-collection' ) }
					onKeyDown={ handleKeyDown }
				>
					{ tabs.map( ( tab, idx ) => {
						const tabId   = `bpsc-tfs-s4-tab-${ idx }`;
						const panelId = `bpsc-tfs-s4-panel-${ idx }`;
						const isActive = idx === activeIdx;
						const TabIcon = tabIcons[ tab.tabIcon ] || null;

						return (
							<button
								key={ tab.id || idx }
								type="button"
								id={ tabId }
								role="tab"
								aria-selected={ isActive }
								aria-controls={ panelId }
								tabIndex={ isActive ? 0 : -1 }
								className={ `bpsc-tfs-tab bpsc-tfs-tab--card ${ isActive ? 'is-active' : '' }` }
								ref={ ( el ) => { tabRefs.current[ idx ] = el; } }
								onClick={ () => setActiveIdx( idx ) }
							>
								{ TabIcon && (
									<span className="bpsc-tfs-tab-icon bpsc-tfs-tab-icon--large" aria-hidden="true">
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

				{ /* Split panels */ }
				{ tabs.map( ( tab, idx ) => {
					const tabId   = `bpsc-tfs-s4-tab-${ idx }`;
					const panelId = `bpsc-tfs-s4-panel-${ idx }`;
					const isActive = idx === activeIdx;

					return (
						<div
							key={ tab.id || idx }
							id={ panelId }
							role="tabpanel"
							aria-labelledby={ tabId }
							className={ `bpsc-tfs-tabpanel bpsc-tfs-s4-panel ${ isActive ? 'is-active' : '' }` }
							hidden={ ! isActive }
						>
							<div className={ `bpsc-tfs-panel-inner ${ imageOnRight ? 'bpsc-tfs-panel-inner--img-right' : 'bpsc-tfs-panel-inner--img-left' }` }>
								{ ! imageOnRight && (
									<div className="bpsc-tfs-panel-visual">
										<PanelImage tab={ tab } attributes={ attributes } />
									</div>
								) }
								<div className="bpsc-tfs-panel-text">
									<PanelContent tab={ tab } attributes={ attributes } />
								</div>
								{ imageOnRight && (
									<div className="bpsc-tfs-panel-visual">
										<PanelImage tab={ tab } attributes={ attributes } />
									</div>
								) }
							</div>
						</div>
					);
				} ) }

				<BottomCta attributes={ attributes } />
			</div>
		</section>
	);
};

export default Style4;
