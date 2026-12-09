import { __ } from '@wordpress/i18n';
import {
	InspectorControls,
	BlockControls,
	AlignmentToolbar,
} from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';

import { tabController } from '../../../../../../bpl-tools/utils/functions';
import { generalStyleTabs } from '../../../utils/options';
import General from './General/General';
import Style from './Style/Style';

const Settings = ( {
	attributes,
	setAttributes,
	clientId,
	device,
	activeContact,
	setActiveContact,
} ) => {
	const { alignment } = attributes;

	return (
		<>
			<InspectorControls>

				<TabPanel
					className="bPlTabPanel"
					activeClass="activeTab"
					tabs={ generalStyleTabs }
					onSelect={ tabController }
				>
					{ ( tab ) => (
						<>
							{ tab.name === 'general' && (
								<General
									attributes={ attributes }
									setAttributes={ setAttributes }
									clientId={ clientId }
									device={ device }
									activeContact={ activeContact }
									setActiveContact={ setActiveContact }
								/>
							) }
							{ tab.name === 'style' && (
								<Style
									attributes={ attributes }
									setAttributes={ setAttributes }
									device={ device }
								/>
							) }
						</>
					) }
				</TabPanel>
			</InspectorControls>

			<BlockControls>
				<AlignmentToolbar
					value={ alignment }
					onChange={ ( val ) =>
						setAttributes( { alignment: val || 'left' } )
					}
					describedBy={ __(
						'Content Alignment',
						'section-collection'
					) }
					alignmentControls={ [
						{
							title: __( 'Left', 'section-collection' ),
							align: 'left',
							icon: 'align-left',
						},
						{
							title: __( 'Center', 'section-collection' ),
							align: 'center',
							icon: 'align-center',
						},
						{
							title: __( 'Right', 'section-collection' ),
							align: 'right',
							icon: 'align-right',
						},
					] }
				/>
			</BlockControls>
		</>
	);
};

export default Settings;
