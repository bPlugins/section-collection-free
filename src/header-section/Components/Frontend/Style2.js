// Style 2 - Centered Editorial
// Two rows. Row 1: search left, logo centered, buttons right. Row 2: the menu,
// centered between hairlines, with a dot indicator and rounded-sm dropdowns.
import { HeaderBrand, HeaderMenu, HeaderActions, HeaderSearch, HeaderTopBar, HeaderDrawer } from '../Common/HeaderParts';
import HeaderShell from '../Common/HeaderShell';

const Style2 = ( props ) => {
	const { attributes, runtime, nodes, ids, isEditor, openId } = props;
	const { content, elements, navAriaLabel } = attributes;

	return (
		<HeaderShell { ...props } theme="style-2">
			{ elements.isTopBar && <HeaderTopBar attributes={ attributes } isEditor={ isEditor } /> }
			<div className="bpsc-header-bar">
				<div className="bpsc-header-container bpsc-header-inner bpsc-header-row1">
					<div className="bpsc-header-slot-left">
						{ elements.isSearch && <HeaderSearch attributes={ attributes } runtime={ runtime } ids={ ids } isEditor={ isEditor } /> }
					</div>
					<HeaderBrand content={ content } elements={ elements } runtime={ runtime } isEditor={ isEditor } />
					<HeaderActions attributes={ attributes } runtime={ runtime } ids={ ids } isEditor={ isEditor } withSearch={ false } />
				</div>
				{ elements.isMenu && (
					<div className="bpsc-header-row2">
						<div className="bpsc-header-container">
							<HeaderMenu nodes={ nodes } ids={ ids } isEditor={ isEditor } navLabel={ navAriaLabel } openId={ openId } />
						</div>
					</div>
				) }
			</div>
			<HeaderDrawer attributes={ attributes } runtime={ runtime } nodes={ nodes } ids={ ids } isEditor={ isEditor } />
		</HeaderShell>
	);
};

export default Style2;
