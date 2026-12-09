import { __ } from "@wordpress/i18n";

import { PanelBody } from "@wordpress/components";
import { ItemsPanel } from "../../../../../../../bpl-tools/Components";
import infoGridSetting from "../../../Common/info-grid/infoGridSetting";
import { assetUrl } from '../../../../../utils/assets';

const General = ({ attributes, setAttributes }) => {
 
  
  const newInfoGrid = {
    title: __("New card title", "section-collection"),
    image: assetUrl( 'images/defaults/feature-img-49.webp' ),
    lightShape: false,
    blurGlowEllipse: false,
  };

  return (
    <PanelBody
      className="bPlPanelBody"
      title={__("Info Grid", "section-collection")}
      initialOpen={true}
    >
      <ItemsPanel
        newItem={newInfoGrid}
        design="sortable"
        attributes={attributes}
        setAttributes={setAttributes}
        arrKey="infoGrid"
        itemLabel={__("Card", "section-collection")}
        ItemSettings={infoGridSetting}
        // premiumProps={premiumProps}
      />
    </PanelBody>
  );
};

export default General;
