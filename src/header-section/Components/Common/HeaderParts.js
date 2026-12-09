import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { safeHref } from '../../../utils/security';
import { socialIcons, headerIcons } from '../../utils/icons';
import { hasRealUrl } from '../../utils/menuTree';
import { socialPlatformOptions } from '../../utils/options';

/**
 * Shared, presentational header building blocks. Each Components/Frontend/
 * StyleN.js composes them differently, so the five layouts stay distinct while
 * every element (and every ARIA relationship) is implemented once.
 *
 * Interactive state (open / closed) is owned by `utils/headerEngine.js` on the
 * front end and by the editor's preview toolbar in the canvas — these parts only
 * render the initial, closed markup. In the editor every link is inert so
 * clicking around the canvas can never leave the page being edited.
 */

const relFor = ( n ) => [ n.newTab && 'noopener noreferrer', n.nofollow && 'nofollow' ].filter( Boolean ).join( ' ' ) || undefined;

const linkAttrs = ( n, isEditor ) => ( {
	href: safeHref( n.url ),
	target: n.newTab ? '_blank' : undefined,
	rel: relFor( n ),
	'aria-current': n.current ? 'page' : undefined,
	onClick: isEditor ? ( e ) => e.preventDefault() : undefined,
	tabIndex: isEditor ? -1 : undefined,
} );

const NewTabText = ( { n } ) => ( n.newTab ? <span className="bpsc-sr">{ __( '(opens in a new tab)', 'section-collection' ) }</span> : null );

const Badge = ( { text } ) => ( text ? <span className="bpsc-header-badge">{ text }</span> : null );

/* ── Brand ───────────────────────────────────────────────────────────── */

export const HeaderBrand = ( { content, elements, runtime, isEditor, className = '', solid = false } ) => {
	const normal = content.logo?.url ? content.logo : content.useSiteIdentity && runtime?.siteLogo?.url ? runtime.siteLogo : null;
	const scrolled = content.logoScrolled?.url ? content.logoScrolled : null;
	// The drawer has its own solid background: use the "after scroll" logo there when one is set.
	const logo = solid ? scrolled || normal : normal || scrolled;
	const alt = ! solid && normal && scrolled ? scrolled : null;
	const light = ! solid && content.logoLight?.url ? content.logoLight : null;
	const name = content.brandName || ( content.useSiteIdentity ? runtime?.siteName : '' ) || '';
	const hasImg = elements.isLogo && !! logo?.url;
	const showName = elements.isBrandName && !! name;
	const showMark = elements.isLogo && ! hasImg && elements.isLogoMark;
	const showTagline = elements.isBrandName && elements.isTagline && !! content.tagline;
	const accessible = name || logo?.alt || runtime?.siteName || __( 'Home', 'section-collection' );

	if ( ! hasImg && ! showName && ! showMark ) return null;

	return (
		<a
			className={ `bpsc-header-brand ${ className }` }
			href={ safeHref( content.logoUrl || runtime?.homeUrl || '/' ) }
			aria-label={ showName ? undefined : accessible }
			onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
			tabIndex={ isEditor ? -1 : undefined }
		>
			{ hasImg && (
				<span className={ `bpsc-header-logo${ alt ? ' has-scrolled' : '' }${ light ? ' has-light' : '' }` }>
					<img className="bpsc-header-logo-img" src={ logo.url } alt={ showName ? '' : logo.alt || accessible } />
					{ alt && <img className="bpsc-header-logo-alt bpsc-header-logo-scrolled" src={ alt.url } alt="" aria-hidden="true" /> }
					{ light && <img className="bpsc-header-logo-alt bpsc-header-logo-light" src={ light.url } alt="" aria-hidden="true" /> }
				</span>
			) }
			{ showMark && (
				<span className="bpsc-header-mark" aria-hidden="true">
					{ headerIcons.mark }
				</span>
			) }
			{ ( showName || showTagline ) && (
				<span className="bpsc-header-brand-text">
					{ showName && <span className="bpsc-header-brand-name">{ name }</span> }
					{ showTagline && <span className="bpsc-header-tagline">{ content.tagline }</span> }
				</span>
			) }
		</a>
	);
};

/* ── Desktop menu ────────────────────────────────────────────────────── */

const SubLink = ( { n } ) => (
	<>
		<span className="bpsc-header-sublink-text">
			<span className="bpsc-header-sublink-label">
				{ n.label }
				<Badge text={ n.badge } />
			</span>
			{ n.description && <span className="bpsc-header-sublink-desc">{ n.description }</span> }
		</span>
		<NewTabText n={ n } />
	</>
);

const SubItem = ( { n, id, isEditor } ) => {
	const hasSub = n.children.length > 0;
	const panelId = `${ id }-panel`;
	const linkNode = hasSub && ! hasRealUrl( n ) ? null : (
		<a className="bpsc-header-sublink" { ...linkAttrs( n, isEditor ) }>
			<SubLink n={ n } />
		</a>
	);

	return (
		<li className={ `bpsc-header-subitem${ hasSub ? ' has-sub' : '' }${ n.current ? ' is-current' : '' }${ n.ancestor ? ' is-current-ancestor' : '' }` }>
			{ linkNode }
			{ hasSub && (
				<button
					type="button"
					className={ linkNode ? 'bpsc-submenu-toggle bpsc-subtoggle' : 'bpsc-header-sublink bpsc-header-sublink-btn' }
					data-bph-toggle=""
					aria-expanded="false"
					aria-controls={ panelId }
					aria-label={ linkNode ? `${ __( 'Toggle submenu:', 'section-collection' ) } ${ n.label }` : undefined }
					tabIndex={ isEditor ? -1 : undefined }
				>
					{ ! linkNode && (
						<span className="bpsc-header-sublink-text">
							<span className="bpsc-header-sublink-label">
								{ n.label }
								<Badge text={ n.badge } />
							</span>
							{ n.description && <span className="bpsc-header-sublink-desc">{ n.description }</span> }
						</span>
					) }
					<span className="bpsc-chev" aria-hidden="true">{ headerIcons.chevronRight }</span>
				</button>
			) }
			{ hasSub && (
				<div className="bpsc-header-panel bpsc-header-flyout" id={ panelId }>
					<ul>
						{ n.children.map( ( c, i ) => (
							<SubItem key={ c.id } n={ c } id={ `${ id }-${ i }` } isEditor={ isEditor } />
						) ) }
					</ul>
				</div>
			) }
		</li>
	);
};

const MegaPanel = ( { n, id, isEditor } ) => {
	const featured = n.mega?.featured;
	return (
		<div className="bpsc-header-panel bpsc-header-mega" id={ `${ id }-panel` } data-width={ n.mega?.width || 'container' }>
			<div className={ `bpsc-header-mega-grid${ featured ? ' has-featured' : '' }` } style={ { '--bph-cols': n.mega?.columns || 3 } }>
				{ n.children.map( ( col ) => (
					<div className="bpsc-header-mega-col" key={ col.id }>
						{ col.label && (
							<p className="bpsc-header-mega-heading">
								{ hasRealUrl( col ) ? (
									<a { ...linkAttrs( col, isEditor ) }>{ col.label }</a>
								) : (
									col.label
								) }
							</p>
						) }
						<ul>
							{ col.children.map( ( l ) => (
								<li key={ l.id } className={ l.current ? 'is-current' : undefined }>
									<a className="bpsc-header-sublink" { ...linkAttrs( l, isEditor ) }>
										<SubLink n={ l } />
									</a>
								</li>
							) ) }
						</ul>
					</div>
				) ) }
				{ featured && (
					<div className="bpsc-header-featured">
						{ featured.image?.url ? (
							<img className="bpsc-header-featured-img" src={ featured.image.url } alt={ featured.image.alt || '' } />
						) : (
							<span className="bpsc-header-featured-mark" aria-hidden="true">{ headerIcons.mark }</span>
						) }
						{ featured.title && <p className="bpsc-header-featured-title">{ featured.title }</p> }
						{ featured.text && <p className="bpsc-header-featured-text">{ featured.text }</p> }
						{ featured.ctaText && (
							<a
								className="bpsc-header-featured-cta"
								href={ safeHref( featured.ctaUrl ) }
								onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
								tabIndex={ isEditor ? -1 : undefined }
							>
								{ featured.ctaText }
								<span className="bpsc-chev" aria-hidden="true">{ headerIcons.arrow }</span>
							</a>
						) }
					</div>
				) }
			</div>
		</div>
	);
};

const MenuItem = ( { n, id, isEditor, openId } ) => {
	const hasSub = n.children.length > 0;
	const panelId = `${ id }-panel`;
	const open = openId === n.id;
	const linkOnly = hasSub && hasRealUrl( n );
	const cls = [
		'bpsc-header-item',
		hasSub && 'has-sub',
		`is-${ n.type }`,
		'mega' === n.type && 'auto' !== n.mega?.width && 'is-mega-wide',
		'mega' === n.type && `is-mega-${ n.mega?.width || 'container' }`,
		n.current && 'is-current',
		n.ancestor && 'is-current-ancestor',
		open && 'is-open',
	].filter( Boolean ).join( ' ' );

	return (
		<li className={ cls }>
			{ ( ! hasSub || linkOnly ) && (
				<a className="bpsc-header-link" { ...linkAttrs( n, isEditor ) }>
					{ n.label }
					<Badge text={ n.badge } />
					<NewTabText n={ n } />
				</a>
			) }
			{ linkOnly && (
				<button
					type="button"
					className="bpsc-submenu-toggle"
					data-bph-toggle=""
					aria-expanded={ open ? 'true' : 'false' }
					aria-controls={ panelId }
					aria-label={ `${ __( 'Toggle submenu:', 'section-collection' ) } ${ n.label }` }
					tabIndex={ isEditor ? -1 : undefined }
				>
					<span className="bpsc-chev" aria-hidden="true">{ headerIcons.chevron }</span>
				</button>
			) }
			{ hasSub && ! linkOnly && (
				<button
					type="button"
					className="bpsc-header-link bpsc-header-link-btn"
					data-bph-toggle=""
					aria-expanded={ open ? 'true' : 'false' }
					aria-controls={ panelId }
					tabIndex={ isEditor ? -1 : undefined }
				>
					{ n.label }
					<Badge text={ n.badge } />
					<span className="bpsc-chev" aria-hidden="true">{ headerIcons.chevron }</span>
				</button>
			) }
			{ hasSub && 'mega' === n.type && <MegaPanel n={ n } id={ id } isEditor={ isEditor } /> }
			{ hasSub && 'mega' !== n.type && (
				<div className="bpsc-header-panel bpsc-header-dropdown" id={ panelId }>
					<ul>
						{ n.children.map( ( c, i ) => (
							<SubItem key={ c.id } n={ c } id={ `${ id }-${ i }` } isEditor={ isEditor } />
						) ) }
					</ul>
				</div>
			) }
		</li>
	);
};

export const HeaderMenu = ( { nodes, ids, isEditor, navLabel, openId } ) => (
	<nav className="bpsc-header-nav" aria-label={ navLabel }>
		<ul className="bpsc-header-menu">
			{ nodes.map( ( n, i ) => (
				<MenuItem key={ n.id } n={ n } id={ `${ ids.base }-m${ i }` } isEditor={ isEditor } openId={ openId } />
			) ) }
		</ul>
	</nav>
);

/* ── Actions: search, CTAs, hamburger ────────────────────────────────── */

export const HeaderSearchForm = ( { content, search, runtime, isEditor, inputId } ) => (
	<form
		className="bpsc-header-search-form"
		role="search"
		method="get"
		action={ safeHref( search?.action || runtime?.searchAction || runtime?.homeUrl || '/' ) }
		onSubmit={ isEditor ? ( e ) => e.preventDefault() : undefined }
	>
		<label className="bpsc-sr" htmlFor={ inputId }>{ content.searchLabel || __( 'Search', 'section-collection' ) }</label>
		<span className="bpsc-header-search-glyph" aria-hidden="true">{ headerIcons.search }</span>
		<input id={ inputId } type="search" name="s" placeholder={ content.searchPlaceholder } autoComplete="off" tabIndex={ isEditor ? -1 : undefined } />
		{ search?.postType && <input type="hidden" name="post_type" value={ search.postType } /> }
		<button type="submit" className="bpsc-header-search-submit" tabIndex={ isEditor ? -1 : undefined }>
			{ content.searchLabel || __( 'Search', 'section-collection' ) }
		</button>
	</form>
);

export const HeaderSearch = ( { attributes, runtime, ids, isEditor } ) => {
	const { content, search } = attributes;
	return (
		<div className="bpsc-header-search" data-bph-search-wrap="">
			<button
				type="button"
				className="bpsc-header-icon-btn"
				data-bph-search-toggle=""
				aria-expanded="false"
				aria-controls={ ids.search }
				aria-label={ content.searchLabel || __( 'Search', 'section-collection' ) }
				tabIndex={ isEditor ? -1 : undefined }
			>
				{ headerIcons.search }
			</button>
			<div className="bpsc-header-search-panel" id={ ids.search } data-bph-search-panel="">
				<div className="bpsc-header-search-panel-inner">
					<HeaderSearchForm content={ content } search={ search } runtime={ runtime } isEditor={ isEditor } inputId={ `${ ids.search }-input` } />
				</div>
			</div>
		</div>
	);
};

const CtaLink = ( { cta, className, isEditor, arrow = false } ) =>
	cta?.text ? (
		<a
			className={ className }
			href={ safeHref( cta.url ) }
			target={ cta.newTab ? '_blank' : undefined }
			rel={ cta.newTab ? 'noopener noreferrer' : undefined }
			onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
			tabIndex={ isEditor ? -1 : undefined }
		>
			{ cta.text }
			{ arrow && <span className="bpsc-chev" aria-hidden="true">{ headerIcons.arrow }</span> }
			{ cta.newTab && <span className="bpsc-sr">{ __( '(opens in a new tab)', 'section-collection' ) }</span> }
		</a>
	) : null;

export const HeaderHamburger = ( { attributes, ids, isEditor } ) => (
	<button
		type="button"
		className="bpsc-header-hamburger"
		data-bph-hamburger=""
		aria-expanded="false"
		aria-controls={ ids.drawer }
		aria-label={ attributes.content.menuToggleLabel || __( 'Menu', 'section-collection' ) }
		tabIndex={ isEditor ? -1 : undefined }
	>
		<span className="bpsc-ham" aria-hidden="true">
			<i />
			<i />
			<i />
		</span>
	</button>
);

export const HeaderActions = ( { attributes, runtime, ids, isEditor, withSearch = true, arrow = false } ) => {
	const { elements, cta, ctaSecondary } = attributes;
	return (
		<div className="bpsc-header-actions">
			{ withSearch && elements.isSearch && <HeaderSearch attributes={ attributes } runtime={ runtime } ids={ ids } isEditor={ isEditor } /> }
			{ elements.isCtaSecondary && <CtaLink cta={ ctaSecondary } className="bpsc-header-cta bpsc-header-cta-secondary" isEditor={ isEditor } /> }
			{ elements.isCta && <CtaLink cta={ cta } className="bpsc-header-cta bpsc-header-cta-primary" isEditor={ isEditor } arrow={ arrow } /> }
			{ elements.isMenu && <HeaderHamburger attributes={ attributes } ids={ ids } isEditor={ isEditor } /> }
		</div>
	);
};

/* ── Top bar ─────────────────────────────────────────────────────────── */

export const HeaderSocial = ( { social, isEditor, className = '' } ) => {
	const list = Array.isArray( social ) ? social : [];
	if ( ! list.length ) return null;
	return (
		<ul className={ `bpsc-header-social ${ className }` }>
			{ list.map( ( s ) => {
				const label = socialPlatformOptions.find( ( o ) => o.value === s.platform )?.label || s.platform;
				return (
					<li key={ s.id }>
						<a
							className="bpsc-header-social-link"
							href={ safeHref( s.url ) }
							aria-label={ label }
							target={ s.newTab ? '_blank' : undefined }
							rel={ s.newTab ? 'noopener noreferrer' : undefined }
							onClick={ isEditor ? ( e ) => e.preventDefault() : undefined }
							tabIndex={ isEditor ? -1 : undefined }
						>
							{ socialIcons[ s.platform ] }
						</a>
					</li>
				);
			} ) }
		</ul>
	);
};

export const HeaderContact = ( { contact, isEditor, className = '' } ) => {
	const list = ( Array.isArray( contact ) ? contact : [] ).filter( ( c ) => c.label );
	if ( ! list.length ) return null;
	return (
		<ul className={ `bpsc-header-contact ${ className }` }>
			{ list.map( ( c ) => {
				const url = c.url || ( 'phone' === c.type ? `tel:${ String( c.label ).replace( /[^+\d]/g, '' ) }` : 'email' === c.type ? `mailto:${ c.label }` : '' );
				return (
					<li key={ c.id }>
						<span className="bpsc-header-contact-icon" aria-hidden="true">{ headerIcons[ c.type ] || headerIcons.address }</span>
						{ url ? (
							<a href={ safeHref( url ) } onClick={ isEditor ? ( e ) => e.preventDefault() : undefined } tabIndex={ isEditor ? -1 : undefined }>
								{ c.label }
							</a>
						) : (
							<span>{ c.label }</span>
						) }
					</li>
				);
			} ) }
		</ul>
	);
};

export const HeaderTopBar = ( { attributes, isEditor } ) => {
	const { elements, topBar, social } = attributes;
	const ann = topBar?.announcement || {};
	const key = `bpscHeaderAnn-${ ann.dismissKey || 'v1' }`;
	const [ dismissed, setDismissed ] = useState( () => {
		if ( isEditor || ! ann.dismissible ) return false;
		try {
			return !! window.sessionStorage.getItem( key );
		} catch ( e ) {
			return false;
		}
	} );
	const showAnn = elements.isAnnouncement && ann.text && ! dismissed;
	const showContact = elements.isTopBarContact && ( topBar?.contact || [] ).some( ( c ) => c.label );
	const showSocial = elements.isTopBarSocial && ( social || [] ).length > 0;
	if ( ! showAnn && ! showContact && ! showSocial ) return null;

	const dismiss = () => {
		setDismissed( true );
		try {
			window.sessionStorage.setItem( key, '1' );
		} catch ( e ) { /* storage unavailable */ }
	};

	return (
		<div className={ `bpsc-header-topbar${ showAnn ? ' has-announce' : '' }${ showSocial && false !== elements.isSocialMobile ? ' has-social-m' : '' }` }>
			<div className="bpsc-header-container bpsc-header-topbar-inner" style={ { justifyContent: showAnn && ! showContact && ! showSocial ? 'center' : topBar?.align || 'space-between' } }>
				{ showContact && <HeaderContact contact={ topBar.contact } isEditor={ isEditor } /> }
				{ showAnn && (
					<p className="bpsc-header-announce">
						<span>{ ann.text }</span>
						{ ann.linkText && (
							<a href={ safeHref( ann.linkUrl ) } onClick={ isEditor ? ( e ) => e.preventDefault() : undefined } tabIndex={ isEditor ? -1 : undefined }>
								{ ann.linkText }
							</a>
						) }
						{ ann.dismissible && (
							<button type="button" className="bpsc-header-announce-close" aria-label={ __( 'Dismiss announcement', 'section-collection' ) } onClick={ dismiss } tabIndex={ isEditor ? -1 : undefined }>
								{ headerIcons.close }
							</button>
						) }
					</p>
				) }
				{ showSocial && <HeaderSocial social={ social } isEditor={ isEditor } /> }
			</div>
		</div>
	);
};

/* ── Mobile drawer ───────────────────────────────────────────────────── */

const DrawerItem = ( { n, id, isEditor, expanded } ) => {
	const hasSub = n.children.length > 0;
	const panelId = `${ id }-acc`;
	const linkOnly = hasSub && hasRealUrl( n );
	const cls = [ hasSub && 'has-sub', n.current && 'is-current', n.ancestor && 'is-current-ancestor', hasSub && ( expanded || n.ancestor ) && 'is-open' ].filter( Boolean ).join( ' ' );
	const isMega = 'mega' === n.type;

	return (
		<li className={ cls || undefined }>
			<div className="bpsc-acc-row">
				{ ( ! hasSub || linkOnly ) && (
					<a className="bpsc-acc-link" { ...linkAttrs( n, isEditor ) }>
						{ n.label }
						<Badge text={ n.badge } />
						<NewTabText n={ n } />
					</a>
				) }
				{ hasSub && ! expanded && (
					<button
						type="button"
						className={ linkOnly ? 'bpsc-acc-toggle' : 'bpsc-acc-link bpsc-acc-link-btn' }
						data-bph-acc-toggle=""
						aria-expanded={ cls.includes( 'is-open' ) ? 'true' : 'false' }
						aria-controls={ panelId }
						aria-label={ linkOnly ? `${ __( 'Toggle submenu:', 'section-collection' ) } ${ n.label }` : undefined }
						tabIndex={ isEditor ? -1 : undefined }
					>
						{ ! linkOnly && (
							<>
								{ n.label }
								<Badge text={ n.badge } />
							</>
						) }
						<span className="bpsc-chev" aria-hidden="true">{ headerIcons.chevron }</span>
					</button>
				) }
				{ hasSub && expanded && ! linkOnly && (
					<span className="bpsc-acc-link bpsc-acc-link-static">
						{ n.label }
						<Badge text={ n.badge } />
					</span>
				) }
			</div>
			{ hasSub && (
				<div className="bpsc-acc-panel" id={ panelId }>
					<div className="bpsc-acc-inner">
						{ isMega
							? n.children.map( ( col ) => (
								<div className="bpsc-acc-group" key={ col.id }>
									{ col.label && <p className="bpsc-acc-heading">{ col.label }</p> }
									<ul>
										{ col.children.map( ( l ) => (
											<li key={ l.id } className={ l.current ? 'is-current' : undefined }>
												<div className="bpsc-acc-row">
													<a className="bpsc-acc-link" { ...linkAttrs( l, isEditor ) }>
														{ l.label }
														<Badge text={ l.badge } />
														<NewTabText n={ l } />
													</a>
												</div>
											</li>
										) ) }
									</ul>
								</div>
							) )
							: (
								<ul>
									{ n.children.map( ( c, i ) => (
										<DrawerItem key={ c.id } n={ c } id={ `${ id }-${ i }` } isEditor={ isEditor } expanded={ expanded } />
									) ) }
								</ul>
							) }
					</div>
				</div>
			) }
		</li>
	);
};

export const HeaderDrawer = ( { attributes, runtime, nodes, ids, isEditor } ) => {
	const { content, elements, drawer, topBar, social, cta, ctaSecondary, navAriaLabel, search } = attributes;
	const expanded = 'expanded' === drawer?.submenuMode;
	const showContact = elements.isDrawerContact && ( topBar?.contact || [] ).some( ( c ) => c.label );
	const showSocial = elements.isDrawerSocial && false !== elements.isSocialMobile && ( social || [] ).length > 0;
	const showCtas = elements.isDrawerCta && ( cta?.text || ( elements.isCtaSecondary && ctaSecondary?.text ) );

	return (
		<div className="bpsc-header-drawer-root" data-bph-drawer-root="" data-position={ drawer?.position || 'right' }>
			<div className="bpsc-header-scrim" data-bph-scrim="" aria-hidden="true" />
			<div
				className="bpsc-header-drawer"
				id={ ids.drawer }
				data-bph-drawer=""
				role="dialog"
				aria-modal="true"
				aria-label={ content.drawerHeading || content.menuToggleLabel || __( 'Menu', 'section-collection' ) }
			>
				<div className="bpsc-header-drawer-head">
					<button type="button" className="bpsc-header-close" data-bph-close="" aria-label={ content.closeLabel || __( 'Close menu', 'section-collection' ) } tabIndex={ isEditor ? -1 : undefined }>
						{ headerIcons.close }
					</button>
					<HeaderBrand content={ content } elements={ elements } runtime={ runtime } isEditor={ isEditor } className="bpsc-header-drawer-brand" solid />
				</div>
				<div className="bpsc-header-drawer-body">
					{ elements.isDrawerSearch && elements.isSearch && (
						<div className="bpsc-header-drawer-search">
							<HeaderSearchForm content={ content } search={ search } runtime={ runtime } isEditor={ isEditor } inputId={ `${ ids.drawer }-search` } />
						</div>
					) }
					{ elements.isMenu && (
						<nav aria-label={ `${ navAriaLabel || __( 'Primary', 'section-collection' ) } ${ __( 'mobile', 'section-collection' ) }` }>
							<ul className="bpsc-acc-menu" data-submenu={ drawer?.submenuMode || 'accordion' }>
								{ nodes.map( ( n, i ) => (
									<DrawerItem key={ n.id } n={ n } id={ `${ ids.base }-d${ i }` } isEditor={ isEditor } expanded={ expanded } />
								) ) }
							</ul>
						</nav>
					) }
				</div>
				{ ( showCtas || showContact || showSocial ) && (
					<div className="bpsc-header-drawer-foot">
						{ showCtas && (
							<div className="bpsc-header-drawer-ctas">
								{ elements.isCtaSecondary && <CtaLink cta={ ctaSecondary } className="bpsc-header-cta bpsc-header-cta-secondary" isEditor={ isEditor } /> }
								{ elements.isCta && <CtaLink cta={ cta } className="bpsc-header-cta bpsc-header-cta-primary" isEditor={ isEditor } /> }
							</div>
						) }
						{ showContact && <HeaderContact contact={ topBar.contact } isEditor={ isEditor } className="bpsc-header-drawer-contact" /> }
						{ showSocial && <HeaderSocial social={ social } isEditor={ isEditor } className="bpsc-header-drawer-social" /> }
					</div>
				) }
			</div>
		</div>
	);
};

export const HeaderSkipLink = ( { content, isEditor } ) =>
	isEditor ? null : (
		<a className="bpsc-header-skip" data-bph-skip="" href="#main">
			{ content.skipLinkLabel || __( 'Skip to content', 'section-collection' ) }
		</a>
	);
