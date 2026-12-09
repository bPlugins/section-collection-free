// Style 1 - Clean Corporate
// Logo left, menu next to it, search + secondary + primary CTA on the right.
// Hairline bottom border, underline indicator, white dropdown card and a
// three-column mega panel with a featured card.
import { HeaderBrand, HeaderMenu, HeaderActions, HeaderTopBar, HeaderDrawer } from '../Common/HeaderParts';
import HeaderShell from '../Common/HeaderShell';

const Style1 = ( props ) => {
	const { attributes, runtime, nodes, ids, isEditor, openId } = props;
	const { content, elements, navAriaLabel } = attributes;

	return (
		<HeaderShell { ...props } theme="style-1">
			{ elements.isTopBar && <HeaderTopBar attributes={ attributes } isEditor={ isEditor } /> }
			<div className="bpsc-header-bar">
				<div className="bpsc-header-container bpsc-header-inner">
					<HeaderBrand content={ content } elements={ elements } runtime={ runtime } isEditor={ isEditor } />
					{ elements.isMenu && <HeaderMenu nodes={ nodes } ids={ ids } isEditor={ isEditor } navLabel={ navAriaLabel } openId={ openId } /> }
					<HeaderActions attributes={ attributes } runtime={ runtime } ids={ ids } isEditor={ isEditor } />
				</div>
			</div>
			<HeaderDrawer attributes={ attributes } runtime={ runtime } nodes={ nodes } ids={ ids } isEditor={ isEditor } />
		</HeaderShell>
	);
};

export default Style1;
