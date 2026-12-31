import { safeTag } from '../../../utils/security';
import { HeaderSkipLink } from './HeaderParts';

/**
 * Outer element of every header style. Carries the state classes and data
 * attributes the stylesheet and the engine key off. In the editor the
 * `preview` prop (from the toolbar) fakes each state; on the front end the
 * engine toggles the same classes from real scroll / interaction.
 */
const HeaderShell = ( { attributes, isEditor, preview, forceDiv, theme, children } ) => {
	const { sectionTag, ariaLabel, behavior, drawer, search, layout, menuLinkStyle, content, elements } = attributes;
	const Tag = forceDiv ? 'div' : safeTag( sectionTag, 'header' );
	const state = preview?.state || 'default';
	const transparent = !! behavior?.transparent?.enabled && ( ! isEditor || 'transparent' === state );
	const scrolled = isEditor && 'scrolled' === state;

	const cls = [
		'bpsc-header-section',
		`bpsc-header-style-${ theme.replace( 'style-', '' ) }`,
		isEditor && 'is-editor',
		transparent && 'is-transparent',
		scrolled && 'is-stuck',
		scrolled && behavior?.shrink?.enabled && 'is-shrunk',
		isEditor && preview?.drawer && 'is-drawer-open has-open',
		isEditor && preview?.search && 'is-search-open has-open',
		isEditor && ( preview?.dropdown || preview?.mega ) && 'has-open',
	].filter( Boolean ).join( ' ' );

	return (
		<Tag
			className={ cls }
			data-bpsc-header=""
			aria-label={ ariaLabel || undefined }
			data-position={ isEditor ? 'static' : behavior?.position || 'static' }
			data-search-mode={ search?.mode || 'overlay' }
			data-anim={ behavior?.dropdownAnimation || 'fade' }
			data-menu-align={ layout?.menuAlign || 'left' }
			data-indicator={ menuLinkStyle?.indicator || 'underline' }
			data-drawer={ drawer?.position || 'right' }
			data-hamburger={ drawer?.hamburger || 'lines' }
			data-topbar={ elements?.isTopBar ? 'on' : 'off' }
		>
			{ elements?.isSkipLink && <HeaderSkipLink content={ content } isEditor={ isEditor } /> }
			{ children }
		</Tag>
	);
};

export default HeaderShell;
