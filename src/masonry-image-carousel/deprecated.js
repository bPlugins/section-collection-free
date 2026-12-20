/**
 * Masonry Image Carousel is a static block: its saved HTML holds the picture addresses.
 *
 * 2.1.3 replaced the stock pictures (Lorem Picsum) used by this block's inserter preview
 * with CC0 photos. A block saved with one of the old addresses (for example copied from
 * a preview or a demo) is still valid as it is; this entry is used for it (isEligible)
 * and moves it to the new pictures (migrate), so the next save stores the new addresses.
 * Until then the published page shows the new pictures through includes/ReplacedAssets.php.
 */
import save from './save';
import metadata from './block.json';
import { hasOldAssets, replaceOldAssets } from '../utils/assets';

const v213Pictures = {
	attributes: metadata.attributes,
	supports: metadata.supports,
	isEligible: ( attributes ) => hasOldAssets( attributes ),
	migrate: ( attributes ) => replaceOldAssets( attributes ),
	save,
};

export default [ v213Pictures ];
