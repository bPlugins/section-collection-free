import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  RangeControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { BorderControl } from '../../../../../utils/wpComponents';
import {
  Background,
  BoxControl,
  ColorControl,
  Device,
  Label,
  ShadowControl,
  Typography,
} from "../../../../../../../bpl-tools/Components";
const Style = ({ attributes, setAttributes, device }) => {
  const { styles = {}, options = {} } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Container", "section-collection")}
        initialOpen={true}
      >
        <Background
          value={styles.bg}
          onChange={(value) =>
            setAttributes({ styles: { ...styles, bg: value } })
          }
        />

        <UnitControl
          className="mt10"
          label={__("MinHeight", "section-collection")}
          step={1}
          value={styles?.height}
          onChange={(value) =>
            setAttributes({ styles: { ...styles, height: value } })
          }
        />
        <BoxControl
          label={__("Border Radius", "section-collection")}
          className="mt10"
          values={styles?.radius}
          onChange={(value) =>
            setAttributes({ styles: { ...styles, radius: value } })
          }
        />

        <PanelRow>
          <Label> { __( 'Margin', 'section-collection' ) }</Label>
          <Device />
        </PanelRow>
        <BoxControl
          className="mt10"
          values={styles?.margin[device]}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                margin: { ...styles.margin, [device]: value },
              },
            })
          }
        />
        <PanelRow>
          <Label> { __( 'Padding', 'section-collection' ) }</Label>
          <Device />
        </PanelRow>
        <BoxControl
          className="mt10"
          values={styles?.padding[device]}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                padding: { ...styles.padding, [device]: value },
              },
            })
          }
        />
        <PanelRow>
          <Label> { __( 'Heading Gap', 'section-collection' ) }</Label>
          <Device />
        </PanelRow>
        <RangeControl
          className="mt10"
          min={1}
          max={500}
          step={1}
          value={styles?.gap[device]}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                gap: { ...styles.gap, [device]: value },
              },
            })
          }
        />
      </PanelBody>

      {(options?.showSubTitle || options?.showTitle || options?.showTag) && (
        <PanelBody
          className="bPlPanelBody"
          title={__("Header", "section-collection")}
          initialOpen={false}
        >
          <ColorControl
            label={__("Tag Color", "section-collection")}
            value={styles?.header?.color}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: { ...styles.header, color: value },
                },
              })
            }
          />
          <Typography
            className="mt10"
            label={__("Tag Typography", "section-collection")}
            value={styles?.header?.typo}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: { ...styles.header, typo: value },
                },
              })
            }
          />
          <BoxControl
            label={__("Tag Padding", "section-collection")}
            className="mt10"
            values={styles?.header?.padding}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: { ...styles.header, padding: value },
                },
              })
            }
          />
          <BoxControl
            label={__("Tag Border Radius", "section-collection")}
            className="mt10"
            values={styles?.header?.radius}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: { ...styles.header, radius: value },
                },
              })
            }
          />

          <ColorControl
            label={__("Title Color", "section-collection")}
            value={styles?.header?.title?.color}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: {
                    ...styles.header,
                    title: { ...styles.header.title, color: value },
                  },
                },
              })
            }
          />
          <Typography
            className="mt10"
            label={__("Title Typography", "section-collection")}
            value={styles?.header?.title?.typo}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: {
                    ...styles.header,
                    title: { ...styles.header.title, typo: value },
                  },
                },
              })
            }
          />
          <ColorControl
            label={__("Sub Title Color", "section-collection")}
            value={styles?.header?.subTitle?.color}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: {
                    ...styles.header,
                    subTitle: { ...styles.header.subTitle, color: value },
                  },
                },
              })
            }
          />
          <Typography
            className="mt10"
            label={__("Sub Title Typography", "section-collection")}
            value={styles?.header?.subTitle?.typo}
            onChange={(value) =>
              setAttributes({
                styles: {
                  ...styles,
                  header: {
                    ...styles.header,
                    subTitle: { ...styles.header.subTitle, typo: value },
                  },
                },
              })
            }
          />
        </PanelBody>
      )}

      <PanelBody
        initialOpen={false}
        className="bPlPanelBody"
        title={__("Brank Mark", "section-collection")}
      >
        <Background
          label={__("Background", "section-collection")}
          value={styles?.brandMark?.bg}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                brandMark: { ...styles.brandMark, bg: value },
              },
            })
          }
        />
        <UnitControl
          className="mt10"
          label={__("Width", "section-collection")}
          value={styles?.brandMark?.width}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                brandMark: { ...styles.brandMark, width: value },
              },
            })
          }
        />
        <UnitControl
          className="mt10"
          label={__("Height", "section-collection")}
          value={styles?.brandMark?.height}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                brandMark: { ...styles.brandMark, height: value },
              },
            })
          }
        />
        <BoxControl
          className="mt10"
          label={__("Border Radius", "section-collection")}
          values={styles?.brandMark?.radius}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                brandMark: { ...styles.brandMark, radius: value },
              },
            })
          }
        />
        <ShadowControl
          className="mt10"
          label={__("Shadow", "section-collection")}
          value={styles?.brandMark?.shadow}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                brandMark: { ...styles.brandMark, shadow: value },
              },
            })
          }
        />
        {!options?.uploadImage && (
          <>
            {" "}
            <ColorControl
              label={__("Mark Color", "section-collection")}
              value={styles?.brandMark?.mark?.color}
              onChange={(value) =>
                setAttributes({
                  styles: {
                    ...styles,
                    brandMark: {
                      ...styles.brandMark,
                      mark: { ...styles.brandMark.mark, color: value },
                    },
                  },
                })
              }
            />
            <Typography
              label={__("Mark Typography", "section-collection")}
              value={styles?.brandMark?.mark?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: {
                    ...styles,
                    brandMark: {
                      ...styles.brandMark,
                      mark: { ...styles.brandMark.mark, typo: value },
                    },
                  },
                })
              }
            />
            <ColorControl
              className="mt10"
              label={__("Title Color", "section-collection")}
              value={styles?.brandMark?.title?.color}
              onChange={(value) =>
                setAttributes({
                  styles: {
                    ...styles,
                    brandMark: {
                      ...styles.brandMark,
                      title: { ...styles.brandMark.title, color: value },
                    },
                  },
                })
              }
            />
            <Typography
              className="mt10"
              label={__("Title Typography", "section-collection")}
              value={styles?.brandMark?.title?.typo}
              onChange={(value) =>
                setAttributes({
                  styles: {
                    ...styles,
                    brandMark: {
                      ...styles.brandMark,
                      title: { ...styles.brandMark.title, typo: value },
                    },
                  },
                })
              }
            />
            <BoxControl
              className="mt10"
              label={__("Margin", "section-collection")}
              values={styles?.brandMark?.title?.margin}
              onChange={(value) =>
                setAttributes({
                  styles: {
                    ...styles,
                    brandMark: {
                      ...styles.brandMark,
                      title: { ...styles.brandMark.title, margin: value },
                    },
                  },
                })
              }
            />
          </>
        )}
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        initialOpen={false}
        title={__("Team Member", "section-collection")}
      >
        <UnitControl
          className="mt10"
          label={__("Width", "section-collection")}
          value={styles?.teamMember?.width}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, width: value },
              },
            })
          }
        />
        <UnitControl
          className="mt10"
          label={__("Height", "section-collection")}
          value={styles?.teamMember?.height}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, height: value },
              },
            })
          }
        />
        <BoxControl
          className="mt10"
          label={__("Border Radius", "section-collection")}
          values={styles?.teamMember?.radius}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, radius: value },
              },
            })
          }
        />
        <ShadowControl
          className="mt10"
          label={__("Shadow", "section-collection")}
          value={styles?.teamMember?.shadow}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, shadow: value },
              },
            })
          }
        />
        <BorderControl
          className="mt10"
          label={__("Border", "section-collection")}
          value={styles?.teamMember?.border}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, border: value },
              },
            })
          }
        />
        <RangeControl
          className="mt10"
          label={__("Scale", "section-collection")}
          value={styles?.teamMember?.scal}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, scal: value },
              },
            })
          }
          min={0}
          max={2}
          step={0.01}
        />
        <ShadowControl
          className="mt10"
          label={__("Hover Shadow", "section-collection")}
          value={styles?.teamMember?.hoverShadow}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, hoverShadow: value },
              },
            })
          }
        />
        <BorderControl
          className="mt10"
          label={__("Hover Border", "section-collection")}
          value={styles?.teamMember?.hoverBorder}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: { ...styles.teamMember, hoverBorder: value },
              },
            })
          }
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        initialOpen={false}
        title={__("Orbit Ring", "section-collection")}
      >
        <BorderControl
          className="mt10"
          label={__("Ring (Only Width, Color, Style)", "section-collection")}
          value={styles?.teamMember?.orbit?.ring}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  orbit: { ...styles.teamMember.orbit, ring: value },
                },
              },
            })
          }
        />
        <RangeControl
          className="mt15"
          label={__("Animation Duration", "section-collection")}
          value={styles?.teamMember?.orbit?.animation}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  orbit: { ...styles.teamMember.orbit, animation: value },
                },
              },
            })
          }
          min={0}
          max={200}
          step={1}
        />
        <UnitControl
          className="mt15"
          label={__("Orbit Gap", "section-collection")}
          value={styles?.teamMember?.orbit?.width}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  orbit: { ...styles.teamMember.orbit, width: value },
                },
              },
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        initialOpen={false}
        title={__("Team Member Name", "section-collection")}
      >
        <Typography
          label={__("Typography", "section-collection")}
          value={styles?.teamMember?.name?.typo}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, typo: value },
                },
              },
            })
          }
        />
        <ColorControl
          className="mt10"
          label={__("Color", "section-collection")}
          value={styles?.teamMember?.name?.color}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, color: value },
                },
              },
            })
          }
        />
        <Background
          className="mt10"
          label={__("Background", "section-collection")}
          value={styles?.teamMember?.name?.bg}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, bg: value },
                },
              },
            })
          }
        />
        <BoxControl
          className="mt10"
          label={__("Padding", "section-collection")}
          values={styles?.teamMember?.name?.padding}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, padding: value },
                },
              },
            })
          }
        />
        <BoxControl
          className="mt10"
          label={__("Border Radius", "section-collection")}
          values={styles?.teamMember?.name?.radius}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, radius: value },
                },
              },
            })
          }
        />
        <BorderControl
          className="mt10"
          label={__("Border", "section-collection")}
          value={styles?.teamMember?.name?.border}
          onChange={(value) =>
            setAttributes({
              styles: {
                ...styles,
                teamMember: {
                  ...styles.teamMember,
                  name: { ...styles.teamMember.name, border: value },
                },
              },
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default Style;
