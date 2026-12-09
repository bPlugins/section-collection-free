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
import { updateData } from '../../../utils/functions';

const Settings = ( {
	attributes,
	setAttributes,
	clientId,
	device,
	activeEvent,
	setActiveEvent,
} ) => {
	const { header } = attributes;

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
									activeEvent={ activeEvent }
									setActiveEvent={ setActiveEvent }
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
					value={ header?.alignment || 'center' }
					onChange={ ( val ) =>
						setAttributes( {
							header: updateData(
								header,
								val || 'center',
								'alignment'
							),
						} )
					}
					describedBy={ __(
						'Header Alignment',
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
