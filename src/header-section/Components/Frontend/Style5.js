// Style 5 - Floating Pill
// A detached, fully rounded bar with soft shadow and pill hover / active chips;
// dropdowns float below with a gap. Sits inside the page margin, not edge to edge.
import { HeaderBrand, HeaderMenu, HeaderActions, HeaderTopBar, HeaderDrawer } from '../Common/HeaderParts';
import HeaderShell from '../Common/HeaderShell';

const Style5 = ( props ) => {
	const { attributes, runtime, nodes, ids, isEditor, openId } = props;
	const { content, elements, navAriaLabel } = attributes;

	return (
		<HeaderShell { ...props } theme="style-5">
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

export default Style5;
