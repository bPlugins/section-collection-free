import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import {
  Background,
  BoxControl,
  ColorControl,
  Device,
  Label,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";

const Style = ({ attributes, setAttributes, device }) => {
  const { styles } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section", "section-collection")}
        initialOpen={true}
      >
        <Background
          value={styles?.bg}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "bg") })
          }
        />
        <PanelRow>
          <Label className="mt10">{ __( 'Padding', 'section-collection' ) }</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={styles?.padding[device]}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "padding", device) })
          }
        />

        <PanelRow>
          <Label className="mt10">{__("Margin", "section-collection")}</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={styles?.margin[device]}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "margin", device) })
          }
        />

        <PanelRow>
          <Label className="mt10">{__("Radius", "section-collection")}</Label>
        </PanelRow>

        <BoxControl
          values={styles?.radius}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "radius") })
          }
        />

        <Label className="mt10">{__("Column Gap", "section-collection")}</Label>

        <UnitControl
          value={styles?.gap?.column}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "gap", "column") })
          }
        />

        <Label className="mt10">{__("Row Gap", "section-collection")}</Label>

        <UnitControl
          value={styles?.gap?.row}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "gap", "row") })
          }
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Cards", "section-collection")}
        initialOpen={false}
      >
        <Background
          value={styles?.column?.bg}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "column", "bg") })
          }
        />

        <PanelRow>
          <Label className="mt10">{ __( 'Padding', 'section-collection' ) }</Label>
        </PanelRow>

        <BoxControl
          values={styles?.column?.padding}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "padding"),
            })
          }
        />

        <PanelRow>
          <Label className="mt10">{__("Radius", "section-collection")}</Label>
        </PanelRow>

        <BoxControl
          values={styles?.column?.radius}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "column", "radius") })
          }
        />

        <Label className="mt10">{__("Border", "section-collection")}</Label>

        <BorderControl
          value={styles?.column?.border}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "column", "border") })
          }
        />

        <ColorControl
          className="mt10"
          label={__("Title Color", "section-collection")}
          value={styles?.column?.title?.color}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "title", "color"),
            })
          }
        />

        <ColorControl
          label={__("Title Hover Color", "section-collection")}
          value={styles?.column?.title?.hoverColor}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "title", "hoverColor"),
            })
          }
        />

        <Typography
          label={__("Title Typography", "section-collection")}
          value={styles?.column?.title?.typo}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "title", "typo"),
            })
          }
        />

        <ColorControl
          label={__("Glow Color", "section-collection")}
          value={styles?.column?.glowColor || "#F65C34"}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "glowColor"),
            })
          }
        />

        <UnitControl style={{marginTop:"10px"}} label={__("Image Max Height", "section-collection")} value={styles?.column?.image?.height} onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "image", "height"),
            })
          }  />


          <BoxControl style={{marginTop:"10px"}} label={__("Image Radius", "section-collection")}  values={styles?.column?.image?.radius}  onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "column", "image", "radius"),
            })
          } />
      </PanelBody>
    </>
  );
};

export default Style; 