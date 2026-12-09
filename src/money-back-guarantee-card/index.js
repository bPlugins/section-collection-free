
import { registerBlockType } from '@wordpress/blocks';
import './style.scss';
import Edit from './edit';
import save from './save';
import deprecated from './deprecated';
import metadata from './block.json';
import { blockIcon } from './utils/icons';

registerBlockType( metadata.name, {
	icon: blockIcon,
	edit: Edit,
	save,
	deprecated,
} );
