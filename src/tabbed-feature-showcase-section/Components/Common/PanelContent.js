import { __ } from '@wordpress/i18n';
import { safeHref } from '../../utils/functions';
import { bulletIcons, arrowRightSmIcon } from '../../utils/icons';

const PanelContent = ( { tab, attributes } ) => {
	const { elements, bulletIconStyle } = attributes;

	const {
		showBullets = true,
		showPanelLink = false,
	} = elements || {};

	const bulletKey = bulletIconStyle || 'check-circle';
	const BulletIcon = bulletIcons[ bulletKey ] || bulletIcons[ 'check-circle' ];

	if ( ! tab ) return null;

	return (
		<div className="bpsc-tfs-panel-content">
			{ tab.panelSubtitle && (
				<p className="bpsc-tfs-panel-subtitle">{ tab.panelSubtitle }</p>
			) }
			{ tab.panelTitle && (
				<h3 className="bpsc-tfs-panel-title">{ tab.panelTitle }</h3>
			) }
			{ tab.panelDescription && (
				<p className="bpsc-tfs-panel-body">{ tab.panelDescription }</p>
			) }
			{ showBullets && tab.panelBullets && tab.panelBullets.length > 0 && (
				<ul className="bpsc-tfs-bullets" aria-label={ __( 'Feature highlights', 'section-collection' ) }>
					{ tab.panelBullets.map( ( bullet ) => (
						<li key={ bullet.id } className="bpsc-tfs-bullet">
							<span className="bpsc-tfs-bullet-icon" aria-hidden="true">
								{ BulletIcon }
							</span>
							<span className="bpsc-tfs-bullet-text">{ bullet.text }</span>
						</li>
					) ) }
				</ul>
			) }
			{ showPanelLink && tab.panelCtaLabel && (
				<a
					href={ safeHref( tab.panelCtaUrl ) }
					className="bpsc-tfs-panel-link"
					target={ tab.panelCtaNewTab ? '_blank' : undefined }
					rel={ tab.panelCtaNewTab ? 'noopener noreferrer' : undefined }
				>
					{ tab.panelCtaLabel }
					<span aria-hidden="true" className="bpsc-tfs-panel-link-arrow">
						{ arrowRightSmIcon }
					</span>
				</a>
			) }
		</div>
	);
};

export default PanelContent;
