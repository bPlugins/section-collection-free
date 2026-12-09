import { __ } from '@wordpress/i18n';

import FSCheckoutButton from '../../../../../../bpl-tools/Admin/FSCheckoutButton';
import { proBlocks, premiumPlan } from '../../utils/proBlocks';

import './style.scss';
import { safeHref } from '../../../../utils/security';

const CrownIcon = () => (
	<svg viewBox='0 0 24 24' width='15' height='15' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'>
		<path d='M3 17l3-9 4 5 2-7 2 7 4-5 3 9' />
		<line x1='3' y1='21' x2='21' y2='21' />
	</svg>
);
const ExternalIcon = () => (
	<svg viewBox='0 0 24 24' width='13' height='13' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
		<path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' />
		<polyline points='15 3 21 3 21 9' />
		<line x1='10' y1='14' x2='21' y2='3' />
	</svg>
);

const isConfigured = ( fs ) => Boolean( fs && fs.product_id );

// Fallback demo URL when a pro block doesn't define its own `demo`.
const DEMO_FALLBACK = 'https://bplugins.com/products/section-collection/';

// Catalog of the sections in Section Collection Pro, a separate plugin. This
// free plugin contains none of their code; the cards only describe them.
const ProBlocks = () => {
	const premiumConfigured = isConfigured( premiumPlan?.freemius );

	return (
		<div className='bpscProBlocks'>
			<header className='bpscProHead'>
				<h2 className='bpscProTitle'>{ __( 'Pro Sections', 'section-collection' ) }</h2>
				<p className='bpscProSub'>
					{ __( 'More advanced, interactive sections are available in Section Collection Pro, a separate plugin.', 'section-collection' ) }
				</p>
			</header>

			<div className='bpscProBanner'>
				<div className='bpscProBannerText'>
					<span className='bpscProBannerBadge'><CrownIcon /> { __( 'Section Collection Pro', 'section-collection' ) }</span>
					<h3>{ __( 'Get every Pro section, and all future ones', 'section-collection' ) }</h3>
					<p>{ __( 'Section Collection Pro is a separate plugin with the whole Pro library.', 'section-collection' ) }</p>
				</div>

				<div className='bpscProBannerCta'>
					{ premiumPlan?.priceLabel && <span className='bpscProBannerPrice'>{ premiumPlan.priceLabel }</span> }
					{ premiumConfigured && (
						<FSCheckoutButton freemius={ premiumPlan.freemius } options={ {} } buttonProps={ { className: 'bpscProBtn bpscProBtnLight' } }>
							{ __( 'Get Section Collection Pro', 'section-collection' ) }
						</FSCheckoutButton>
					) }
				</div>
			</div>

			<div className='bpscProGrid'>
				{ proBlocks.map( ( block ) => (
					<div key={ block.name } className='bpscProCard'>
						<div className='bpscProCardTop'>
							<span className='bpscProIcon'>{ block.icon }</span>
							<span className='bpscProTag'>{ __( 'PRO', 'section-collection' ) }</span>
						</div>

						<h4 className='bpscProName'>{ block.title }</h4>
						{ block.description && <p className='bpscProDesc'>{ block.description }</p> }

						<div className='bpscProCardFoot'>
							<span className='bpscProMuted'>{ __( 'Section Collection Pro', 'section-collection' ) }</span>

							<div className='bpscProActions'>
								<a
									className='bpscProDemo'
									href={ safeHref( block.demo || DEMO_FALLBACK ) }
									target='_blank'
									rel='noopener noreferrer'
								>
									{ __( 'Live Demo', 'section-collection' ) } <ExternalIcon />
								</a>
							</div>
						</div>
					</div>
				) ) }
			</div>
		</div>
	);
};

export default ProBlocks;
