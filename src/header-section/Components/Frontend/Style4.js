// Style 4 - Bold Split + Top Bar
// A dark utility bar (contact left, social right, optional announcement) above a
// white bar: logo left, menu right with a bottom-edge indicator and a bold CTA.
import { HeaderBrand, HeaderMenu, HeaderActions, HeaderTopBar, HeaderDrawer } from '../Common/HeaderParts';
import HeaderShell from '../Common/HeaderShell';

const Style4 = ( props ) => {
	const { attributes, runtime, nodes, ids, isEditor, openId } = props;
	const { content, elements, navAriaLabel } = attributes;

	return (
		<HeaderShell { ...props } theme="style-4">
			{ elements.isTopBar && <HeaderTopBar attributes={ attributes } isEditor={ isEditor } /> }
			<div className="bpsc-header-bar">
				<div className="bpsc-header-container bpsc-header-inner">
					<HeaderBrand content={ content } elements={ elements } runtime={ runtime } isEditor={ isEditor } />
					{ elements.isMenu && <HeaderMenu nodes={ nodes } ids={ ids } isEditor={ isEditor } navLabel={ navAriaLabel } openId={ openId } /> }
					<HeaderActions attributes={ attributes } runtime={ runtime } ids={ ids } isEditor={ isEditor } arrow />
				</div>
			</div>
			<HeaderDrawer attributes={ attributes } runtime={ runtime } nodes={ nodes } ids={ ids } isEditor={ isEditor } />
		</HeaderShell>
	);
};

export default Style4;
