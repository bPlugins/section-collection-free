import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import {
  Background,
  BoxControl,
  ColorControl,
  Device,
  Label,
  Typography,
} from "../../../../../../../bpl-tools/Components";
import { updateData } from "../../../../utils/functions";

const Style = ({ attributes, setAttributes, device }) => {
  const { styles } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Section Wrapper", "section-collection")}
        initialOpen={true}
      >
        <Background
          value={styles?.bg}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "bg") })
          }
        />
        <PanelRow>
          <Label>Padding</Label>
          <Device />
        </PanelRow>

        <BoxControl
          values={styles?.padding[device]}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "padding", device) })
          }
        />

        <PanelRow>
          <Label>Margin</Label>
          <Device />
        </PanelRow>

        <BoxControl
          values={styles?.margin[device]}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "margin", device) })
          }
        />

        <BoxControl
          label={__("Radius", "section-collection")}
          values={styles?.radius}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "radius") })
          }
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__(" Content", "section-collection")}
        initialOpen={false}
      >
        <PanelRow>
          <Label>Width</Label> <Device />{" "}
        </PanelRow>

        <UnitControl
          value={styles?.content?.width[device]}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "width", device),
            })
          }
        />

        <Background
          className="mt10"
          value={styles?.content?.bg}
          onChange={(v) =>
            setAttributes({ styles: updateData(styles, v, "content", "bg") })
          }
        />

        <PanelRow>
          <Label>Padding</Label>
          <Device />
        </PanelRow>

        <BoxControl
          values={styles?.content?.padding[device]}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "padding", device),
            })
          }
        />

        {/* <BoxControl className="mt10" label="Radius" values={styles?.content?.radius}  onChange={v=>setAttributes({styles:updateData(styles,v,"content","radius")})}  /> */}

        <PanelRow>
          <Label>Image Height</Label> <Device />
        </PanelRow>
        <UnitControl
          style={{ marginTop: "10px" }}
          value={styles?.content?.image?.height[device]}
          onChange={(v) =>
            setAttributes({
              styles: updateData(
                styles,
                v,
                "content",
                "image",
                "height",
                device
              ),
            })
          }
        />

        <ColorControl
          label="Title Color "
          value={styles?.content?.title?.color}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "title", "color"),
            })
          }
        />
        <Typography
          label="Title Typography "
          value={styles?.content?.title?.typo}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "title", "typo"),
            })
          }
        />
        <ColorControl
          label="Description Color "
          value={styles?.content?.description?.color}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "description", "color"),
            })
          }
        />
        <Typography
          label="Description Typography "
          value={styles?.content?.description?.typo}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "description", "typo"),
            })
          }
        />

        <ColorControl
          label="Button Color "
          value={styles?.content?.button?.color}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "button", "color"),
            })
          }
        />

        <ColorControl
          label="Button Background "
          value={styles?.content?.button?.bg}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "button", "bg"),
            })
          }
        />

        <Typography
          label="Button Typography "
          value={styles?.content?.button?.typo}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "button", "typo"),
            })
          }
        />
        <BoxControl
          label="Button Radius "
          values={styles?.content?.button?.radius}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "content", "button", "radius"),
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
