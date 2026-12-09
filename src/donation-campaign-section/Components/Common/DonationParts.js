import { useEffect, useId, useRef, useState } from '@wordpress/element';
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../../utils/security';
import { arrowIcon, heartIcon } from '../../utils/icons';
import { avatarColor, buildDonateUrl, formatMoney, formatNumber, isRichTextEmpty, num } from '../../utils/functions';
import { sanitizeHTML } from '../../../../../bpl-tools/utils/common';

/**
 * Shared, presentational building blocks. Each Components/Frontend/StyleN.js
 * composes them differently so the four layouts stay genuinely distinct while
 * sharing one implementation of every element.
 *
 * `renderHeading` / `renderSubheading` are render props supplied ONLY from
 * Edit.js (canvas <RichText>). This file never imports RichText because it is
 * also bundled into the public view.js.
 *
 * This block handles NO payments and stores NO data: the Donate button is a
 * plain link to the URL the author configured.
 */

/** 0 -> 1 progress used to animate the meter and the raised count-up once visible. */
const useProgress = ( animate, isEditor ) => {
	const ref = useRef( null );
	const [ f, setF ] = useState( animate && ! isEditor ? 0 : 1 );

	useEffect( () => {
		if ( isEditor || ! animate ) {
			setF( 1 );
			return undefined;
		}
		const el = ref.current;
		const reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		if ( reduce || ! el || ! ( 'IntersectionObserver' in window ) ) {
			setF( 1 );
			return undefined;
		}
		let raf = 0;
		const run = () => {
			const start = performance.now();
			const tick = ( now ) => {
				const t = Math.min( 1, ( now - start ) / 1400 );
				setF( 1 - Math.pow( 1 - t, 3 ) );
				if ( t < 1 ) raf = requestAnimationFrame( tick );
			};
			raf = requestAnimationFrame( tick );
		};
		const io = new IntersectionObserver( ( entries ) => {
			if ( entries.some( ( e ) => e.isIntersecting ) ) {
				io.disconnect();
				run();
			}
		}, { threshold: 0.3 } );
		io.observe( el );
		return () => {
			io.disconnect();
			cancelAnimationFrame( raf );
		};
	}, [ animate, isEditor ] );

	return [ ref, f ];
};

export const DcHead = ( { content, elements, renderHeading, renderSubheading } ) => {
	const { eyebrow, heading, description } = content;

	const headingNode = renderHeading
		? ( elements.isHeading ? renderHeading() : null )
		: ( elements.isHeading && ! isRichTextEmpty( heading ) && (
			<h2 className="bpsc-dc-heading" dangerouslySetInnerHTML={ { __html: sanitizeHTML( heading ) } } />
		) );
	const descNode = renderSubheading
		? ( elements.isDescription ? renderSubheading() : null )
		: ( elements.isDescription && ! isRichTextEmpty( description ) && (
			<p className="bpsc-dc-description" dangerouslySetInnerHTML={ { __html: sanitizeHTML( description ) } } />
		) );

	return (
		<div className="bpsc-dc-head">
			{ elements.isEyebrow && eyebrow && <span className="bpsc-dc-eyebrow">{ eyebrow }</span> }
			{ headingNode }
			{ descNode }
		</div>
	);
};

export const DcImage = ( { content, elements } ) => {
	if ( ! elements.isImage ) return null;
	const image = content.image || {};
	return (
		<div className="bpsc-dc-image">
			{ image.url
				? <img src={ image.url } alt={ image.alt || '' } loading="lazy" />
				: <span className="bpsc-dc-image-placeholder" aria-hidden="true">{ heartIcon }</span> }
		</div>
	);
};

/**
 * Text inside the ring: keep the chosen font size (1em) unless the text wouldn't fit the
 * ring's inner width — then shrink relative to the ring (cqi = 1% of the ring box width).
 * The text is measured by its final length so the size doesn't jump while counting up.
 *
 * @param {string} text      The text that will be shown (final value).
 * @param {number} charWidth Average glyph width in em (bold digits ≈ 0.62).
 */
const fitInRing = ( text, charWidth = 0.62 ) => ( {
	fontSize: `min(1em, ${ ( 62 / ( charWidth * Math.max( 4, String( text ).length ) ) ).toFixed( 2 ) }cqi)`,
} );

/** Goal meter: figures plus a bar, thermometer or ring. */
export const GoalMeter = ( { content, elements, meter, isEditor } ) => {
	const gradId = `bpscDcGrad${ useId().replace( /[^a-zA-Z0-9]/g, '' ) }`;
	const [ ref, f ] = useProgress( false !== meter?.animate, isEditor );
	if ( ! elements.isMeter ) return null;

	const type = [ 'bar', 'thermometer', 'ring' ].includes( meter?.type ) ? meter.type : 'bar';
	const raised = num( content.raised );
	const goal = num( content.goal );
	const realPct = goal > 0 ? ( raised / goal ) * 100 : 0;
	const pct = Math.min( 100, realPct ) * f;
	const reached = goal > 0 && raised >= goal;
	const label = `${ formatMoney( content, raised ) } / ${ formatMoney( content, goal ) }`;

	const RADIUS = 52;
	const CIRC = 2 * Math.PI * RADIUS;

	return (
		<div
			className={ `bpsc-dc-meter bpsc-dc-meter-${ type }` }
			ref={ ref }
			role="progressbar"
			aria-label={ label }
			aria-valuemin={ 0 }
			aria-valuemax={ 100 }
			aria-valuenow={ Math.round( Math.min( 100, realPct ) ) }
		>
			{ 'ring' === type ? (
				<div className="bpsc-dc-ring">
					<div className="bpsc-dc-ring-box">
					<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
						<defs>
							<linearGradient id={ gradId } x1="0" y1="0" x2="1" y2="1">
								<stop offset="0%" className="bpsc-dc-stop-a" />
								<stop offset="100%" className="bpsc-dc-stop-b" />
							</linearGradient>
						</defs>
						<circle className="bpsc-dc-ring-track" cx="60" cy="60" r={ RADIUS } fill="none" />
						<circle
							className="bpsc-dc-ring-fill"
							cx="60"
							cy="60"
							r={ RADIUS }
							fill="none"
							stroke={ `url(#${ gradId })` }
							strokeLinecap="round"
							strokeDasharray={ CIRC }
							strokeDashoffset={ CIRC * ( 1 - pct / 100 ) }
							transform="rotate(-90 60 60)"
						/>
					</svg>
					<div className="bpsc-dc-ring-center">
						<span className="bpsc-dc-raised">
							<span className="bpsc-dc-fit" style={ fitInRing( formatMoney( content, raised ) ) }>{ formatMoney( content, raised * f ) }</span>
						</span>
						<span className="bpsc-dc-fig-label">{ content.raisedLabel }</span>
						<span className="bpsc-dc-ring-goal">
							<span className="bpsc-dc-fit" style={ fitInRing( `${ content.goalLabel } ${ formatMoney( content, goal ) }`, 0.56 ) }>
								{ content.goalLabel } { formatMoney( content, goal ) }
							</span>
						</span>
					</div>
					</div>
				</div>
			) : (
				<>
					<div className="bpsc-dc-figures">
						<div className="bpsc-dc-fig">
							<span className="bpsc-dc-raised">{ formatMoney( content, raised * f ) }</span>
							<span className="bpsc-dc-fig-label">{ content.raisedLabel }</span>
						</div>
						<div className="bpsc-dc-fig bpsc-dc-fig-goal">
							<span className="bpsc-dc-goal">{ formatMoney( content, goal ) }</span>
							<span className="bpsc-dc-fig-label">{ content.goalLabel }</span>
						</div>
					</div>
					<div className="bpsc-dc-bar-wrap">
						{ 'thermometer' === type && (
							<span className="bpsc-dc-bubble" style={ { left: `${ Math.min( 96, Math.max( 4, pct ) ) }%` } } aria-hidden="true">
								{ Math.round( realPct * f ) }%
							</span>
						) }
						<div className="bpsc-dc-bar" aria-hidden="true">
							<span className="bpsc-dc-bar-fill" style={ { width: `${ pct }%` } } />
							{ 'thermometer' === type && (
								<>
									<span className="bpsc-dc-tick" style={ { left: '25%' } } />
									<span className="bpsc-dc-tick" style={ { left: '50%' } } />
									<span className="bpsc-dc-tick" style={ { left: '75%' } } />
								</>
							) }
						</div>
					</div>
				</>
			) }
			{ reached && content.goalReachedText && <p className="bpsc-dc-reached">{ content.goalReachedText }</p> }
		</div>
	);
};

export const CampaignStats = ( { content, elements } ) => {
	if ( ! elements.isStats ) return null;
	const goal = num( content.goal );
	const stats = [];
	if ( elements.isDonors ) stats.push( { key: 'donors', value: formatNumber( content.donors ), label: content.donorsLabel } );
	if ( elements.isDaysLeft ) stats.push( { key: 'days', value: formatNumber( content.daysLeft ), label: content.daysLabel } );
	if ( elements.isPercent ) {
		const pct = goal > 0 ? Math.round( ( num( content.raised ) / goal ) * 100 ) : 0;
		stats.push( { key: 'pct', value: `${ pct }%`, label: content.percentLabel } );
	}
	if ( ! stats.length ) return null;
	return (
		<dl className="bpsc-dc-stats">
			{ stats.map( ( s ) => (
				<div className="bpsc-dc-stat" key={ s.key }>
					<dt className="bpsc-dc-stat-label">{ s.label }</dt>
					<dd className="bpsc-dc-stat-value">{ s.value }</dd>
				</div>
			) ) }
		</dl>
	);
};

/**
 * Frequency toggle, amount chips, custom amount and the Donate link. Holds the
 * visitor's selection locally and builds the link from it. Never submits or
 * stores anything.
 */
export const DonatePanel = ( { attributes, isEditor, layout } ) => {
	const { content, elements, amounts = [] } = attributes;
	const list = amounts.filter( ( a ) => num( a.value ) > 0 );
	const initial = list.find( ( a ) => a.popular ) || list[ 0 ];
	const [ selId, setSelId ] = useState( initial?.id || '' );
	const [ custom, setCustom ] = useState( '' );
	const [ freq, setFreq ] = useState( 'once' );
	const customId = `bpscDcCustom${ useId().replace( /[^a-zA-Z0-9]/g, '' ) }`;

	const selected = list.find( ( a ) => a.id === selSafe( selId, list ) );
	const amount = '' !== custom ? num( custom ) : num( selected?.value );
	const href = buildDonateUrl( content, amount, freq );
	const stop = isEditor ? ( e ) => e.preventDefault() : undefined;

	const secondaryHref = safeHref( content.secondaryUrl, '#' );
	const newTab = !! content.newTab && ! isEditor;

	return (
		<div className={ `bpsc-dc-donate bpsc-dc-donate-${ layout || 'stack' }` }>
			{ elements.isFrequencyToggle && (
				<div className="bpsc-dc-toggle" role="group" aria-label={ __( 'Donation frequency', 'section-collection' ) }>
					{ [ [ 'once', content.onceLabel ], [ 'monthly', content.monthlyLabel ] ].map( ( [ key, text ] ) => (
						<button
							type="button"
							key={ key }
							className={ `bpsc-dc-toggle-btn${ freq === key ? ' is-active' : '' }` }
							aria-pressed={ freq === key }
							onClick={ () => setFreq( key ) }
						>
							{ text }
						</button>
					) ) }
				</div>
			) }

			{ elements.isAmounts && !! list.length && (
				<div className="bpsc-dc-amounts">
					{ content.amountsLabel && <span className="bpsc-dc-amounts-label">{ content.amountsLabel }</span> }
					<div className="bpsc-dc-chips">
						{ list.map( ( a ) => {
							const active = '' === custom && a.id === selSafe( selId, list );
							return (
								<button
									type="button"
									key={ a.id }
									className={ `bpsc-dc-chip${ active ? ' is-active' : '' }` }
									aria-pressed={ active }
									onClick={ () => {
										setSelId( a.id );
										setCustom( '' );
									} }
								>
									{ a.popular && (
										<span className="bpsc-dc-popular">
											<span aria-hidden="true">{ '★' }</span>
											<span className="bpsc-dc-sr-only">{ __( 'Most popular', 'section-collection' ) }</span>
										</span>
									) }
									{ formatMoney( content, a.value ) }
								</button>
							);
						} ) }
					</div>
				</div>
			) }

			{ elements.isAmounts && elements.isCustomAmount && (
				<div className="bpsc-dc-custom">
					<label className="bpsc-dc-sr-only" htmlFor={ customId }>{ content.customLabel || __( 'Custom amount', 'section-collection' ) }</label>
					<span className="bpsc-dc-custom-currency" aria-hidden="true">{ content.currency }</span>
					<input
						id={ customId }
						className="bpsc-dc-input"
						type="text"
						inputMode="decimal"
						autoComplete="off"
						maxLength={ 9 }
						placeholder={ content.customPlaceholder }
						value={ custom }
						onChange={ ( e ) => setCustom( e.target.value.replace( /[^0-9.]/g, '' ) ) }
					/>
				</div>
			) }

			<div className="bpsc-dc-actions">
				<a
					className="bpsc-dc-btn"
					href={ href }
					target={ newTab ? '_blank' : undefined }
					rel={ newTab ? 'noopener noreferrer' : undefined }
					onClick={ stop }
				>
					<span>{ content.buttonText }</span>
					<span className="bpsc-dc-btn-icon" aria-hidden="true">{ arrowIcon }</span>
				</a>
				{ elements.isSecondaryButton && content.secondaryText && (
					<a
						className="bpsc-dc-btn-secondary"
						href={ secondaryHref }
						target={ newTab ? '_blank' : undefined }
						rel={ newTab ? 'noopener noreferrer' : undefined }
						onClick={ stop }
					>
						{ content.secondaryText }
					</a>
				) }
			</div>
		</div>
	);
};

/** Keep the selection valid when the author removes the chosen amount. */
function selSafe( selId, list ) {
	if ( list.some( ( a ) => a.id === selId ) ) return selId;
	return ( list.find( ( a ) => a.popular ) || list[ 0 ] )?.id || '';
}

export const FinePrint = ( { content, elements } ) => {
	if ( ! elements.isFinePrint || ! content.finePrint ) return null;
	return <p className="bpsc-dc-fineprint">{ content.finePrint }</p>;
};

export const Supporters = ( { attributes } ) => {
	const { content, elements, supporters = [] } = attributes;
	if ( ! elements.isSupporters || ! supporters.length ) return null;
	return (
		<div className="bpsc-dc-supporters">
			{ content.supportersTitle && <h3 className="bpsc-dc-supporters-title">{ content.supportersTitle }</h3> }
			<ul className="bpsc-dc-supporter-list">
				{ supporters.map( ( s, i ) => (
					<li className="bpsc-dc-supporter" key={ s.id || i }>
						<span className="bpsc-dc-supporter-avatar" style={ { backgroundColor: avatarColor( s.name, i ) } } aria-hidden="true">
							{ String( s.name || '?' ).trim().charAt( 0 ).toUpperCase() }
						</span>
						<span className="bpsc-dc-supporter-text">
							<span className="bpsc-dc-supporter-name">{ s.name }</span>
							{ s.time && <span className="bpsc-dc-supporter-meta">{ s.time }</span> }
						</span>
						{ num( s.amount ) > 0 && <span className="bpsc-dc-supporter-amount">{ formatMoney( content, s.amount ) }</span> }
					</li>
				) ) }
			</ul>
		</div>
	);
};
