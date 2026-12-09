import { __ } from "@wordpress/i18n";
import { PanelBody, PanelRow, __experimentalSpacer as Spacer, ToggleControl, __experimentalUnitControl as UnitControl } from "@wordpress/components";
import { BoxControl, ColorControl, ShadowControl, SolidBackground, Typography, Background, Label, Device } from "../../../../../../../bpl-tools/Components";
import { borderDefaultVal, resetItem3Padding, resetItemOnePadding, resetItemPadding, resetMargin, resetPadding, resetRadius, resetValues } from './../../../../utils/options';
import { BorderControl } from "../../../../../../../bpl-tools/Components/Deprecated";


const Style = ({ attributes, setAttributes, device = "desktop" }) => {


  const { heading, style, layout, section } = attributes;
  const { theme } = layout;

  return (
    <>
      {/* Theme  */}
      {theme === "theme-1" && (
        <>
          <PanelBody
            className="bPlPanelBody"
            title={__("Features Background", "section-collection")}
            initialOpen={false}
          >

            <Background
              label={__("Background", "section-collection")}
              value={section?.background}
              onChange={(newBg) => {
                setAttributes({
                  section: {
                    ...section, background: newBg,
                  },
                });
              }}
            />

            <Spacer />
            <PanelRow>
              <Label className="">{__("Padding", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.padding[device]}
              resetValues={resetPadding}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    padding: { ...section.padding, [device]: newValue }
                  }
                });
              }}
            />
            <Spacer />

            <PanelRow>
              <Label className="">{__("Margin", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.margin[device]}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    margin: { ...section.margin, [device]: newValue }
                  }
                });
              }}
            />


          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Heading Badge", "section-collection")}
            initialOpen={false}
          >
            <Spacer />

            <ToggleControl
              label={__("Show Badge", "section-collection")}
              checked={heading?.subTitle?.showSubTitle}
              onChange={() => {
                setAttributes({
                  heading: {
                    ...heading,
                    subTitle: {
                      ...heading.subTitle,
                      showSubTitle: !heading?.subTitle?.showSubTitle
                    }
                  }
                });
              }}
            />
            {
              heading?.subTitle?.showSubTitle
                ?
                <>
                  <Spacer />
                  <UnitControl
                    label={__("Icon Height", "section-collection")}
                    value={heading?.subTitle?.height}
                    onChange={(newHeight) => { setAttributes({ heading: { ...heading, subTitle: { ...heading.subTitle, height: newHeight, } } }) }}
                  />

                  <Spacer />

                  <ColorControl
                    label={__("Icon Color", "section-collection")}
                    defaultColor="#fff"
                    value={heading?.subTitle?.iconColor}
                    onChange={(newcolor) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, iconColor: newcolor } },
                      });
                    }}
                  />

                  <Typography
                    label={__("Typography :", "section-collection")}
                    value={heading?.subTitle?.typo}
                    defaults={{
                      fontSize: { desktop: 15, tablet: 12, mobile: 12 },
                    }}
                    onChange={(typog) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, typo: typog } },
                      });
                    }}
                  />

                  <Spacer />

                  <ColorControl
                    label={__("Text Color", "section-collection")}
                    defaultColor="#fff"
                    value={heading?.subTitle?.color}
                    onChange={(newcolor) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, color: newcolor } },
                      });
                    }}
                  />

                  <Spacer />

                  <SolidBackground
                    label={__("Background Color", "section-collection")}
                    value={heading?.subTitle?.bg}
                    onChange={(value) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, bg: value } },
                      });
                    }}
                  />

                  <Spacer />

                  <BoxControl
                    label={__("Padding", "section-collection")}
                    values={heading?.subTitle?.padding}
                    resetValues={resetItemOnePadding}
                    onChange={(newValue) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, padding: newValue } },
                      });
                    }}
                  />
                  <Spacer />

                  <BoxControl
                    label={__("Radius", "section-collection")}
                    values={heading?.subTitle?.radius}
                    resetValues={resetValues}
                    onChange={(redi) => {
                      setAttributes({
                        heading: { ...heading, subTitle: { ...heading.subTitle, radius: redi } },
                      });
                    }}
                  />
                </>
                : " "
            }
          </PanelBody>


          <PanelBody
            className="bPlPanelBody"
            title={__("Heading Title", "section-collection")}
            initialOpen={false}
          >
            <Spacer />

            <ToggleControl
              label={__("Show/Off Title", "section-collection")}
              checked={heading?.title?.showTitle}
              onChange={() => {
                setAttributes({
                  heading: {
                    ...heading,
                    title: {
                      ...heading.title,
                      showTitle: !heading?.title?.showTitle
                    }
                  }
                });
              }}
            />
            {
              heading?.title?.showTitle
                ?
                <>
                  <Spacer />

                  <Typography
                    label={__('Typography:', 'section-collection')}
                    defaults={{
                      fontSize: { desktop: 55, tablet: 28, mobile: 28 },
                    }}
                    value={heading?.title?.typo}
                    onChange={val => {
                      setAttributes({
                        heading: { ...heading, title: { ...heading.title, typo: val } },
                      });
                    }}
                  />

                  <Spacer />

                  <ColorControl
                    label={__("Text Color", "section-collection")}
                    defaultColor="#fff"
                    value={heading?.title?.color}
                    onChange={(newcolor) => {
                      setAttributes({
                        heading: { ...heading, title: { ...heading.title, color: newcolor } },
                      });
                    }}
                  />

                  <Spacer />

                  <BoxControl
                    label={__("Margin", "section-collection")}
                    values={heading?.title?.margin}
                    resetValues={resetValues}
                    onChange={(newMargin) => {
                      setAttributes({
                        heading: { ...heading, title: { ...heading.title, margin: newMargin } },
                      });
                    }}
                  />
                  <Spacer />

                  <BoxControl
                    label={__("Padding", "section-collection")}
                    values={heading?.title?.padding}
                    resetValues={resetValues}
                    onChange={(newPadding) => {
                      setAttributes({
                        heading: { ...heading, title: { ...heading.title, padding: newPadding } },
                      });
                    }}
                  />
                </>
                : ""
            }
          </PanelBody>


          <PanelBody
            className="bPlPanelBody"
            title={__("Feature Items", "section-collection")}
            initialOpen={false}
          >
            <UnitControl
              label={__("Item Gap", "section-collection")}
              value={style?.gap}
              onChange={(newValues) => {
                setAttributes({ style: { ...style, gap: newValues } });
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Margin", "section-collection")}
              values={style?.margin}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, margin: newValue } });
              }}
            />
            <Spacer />

            <BoxControl
              label={__("Item Padding", "section-collection")}
              values={style?.padding}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, padding: newValue } });
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Radius", "section-collection")}
              values={style?.radius}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, radius: newValue } });
              }}
            />

            <Spacer />

            <SolidBackground
              label={__("Item Background Color", "section-collection")}
              value={style?.bg}
              onChange={(value) => {
                setAttributes({ style: { ...style, bg: value } })
              }}
            />

            <Spacer />

            <div >

              <div>
                <BoxControl
                  label={__("Item Padding", "section-collection")}
                  values={style?.bgPadding}
                  resetValues={resetValues}
                  onChange={(newValue) => {
                    setAttributes({ style: { ...style, bgPadding: newValue } });
                  }}
                />
              </div>
            </div>

            <Spacer />

            <UnitControl
              label={__("Icon Height", "section-collection")}
              value={style?.icon?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, icon: { ...style.icon, height: newHeight } } }) }}
            />
            <Spacer />

            <ColorControl
              label={__("Icon Color", "section-collection")}
              defaultColor="#fff"
              value={style?.icon?.color}
              onChange={(col) => { setAttributes({ style: { ...style, icon: { ...style.icon, color: col } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="rgba(255, 255, 255, 0.9)"
              value={style?.title?.color}
              onChange={(col) => { setAttributes({ style: { ...style, title: { ...style.title, color: col } } }) }}
            />

            <Typography
              label={__('Title Typography:', 'section-collection')}
              defaults={{
                fontSize: { desktop: 18, tablet: 18, mobile: 18 },
              }}
              value={style?.title?.typo}
              onChange={(typ) => { setAttributes({ style: { ...style, title: { ...style.title, typo: typ } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Description Color", "section-collection")}
              defaultColor="rgb(252 252 253 / 50%)"
              value={style?.des?.color}
              onChange={(col) => {
                setAttributes({
                  style: { ...style, des: { ...style.des, color: col } },
                });
              }}
            />
            <Typography
              label={__('Description Typography:', 'section-collection')}
              defaults={{
                fontSize: { desktop: 14, tablet: 14, mobile: 14 },
              }}
              value={style?.des?.typo}
              onChange={(typ) => { setAttributes({ style: { ...style, des: { ...style.des, typo: typ } } }) }}
            />

          </PanelBody>
        </>
      )
      }


      {/* --------------- */}

      {theme === "theme-2" && (
        <>
          <PanelBody
            className="bPlPanelBody"
            title={__("Features Background", "section-collection")}
            initialOpen={false}
          >

            <Background
              label={__("Background", "section-collection")}
              value={section?.background}
              onChange={(newBg) => {
                setAttributes({
                  section: {
                    ...section, background: newBg,
                  },
                });
              }}
            />

            <Spacer />
            <PanelRow>
              <Label className="">{__("Padding", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.padding[device]}
              resetValues={resetPadding}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    padding: { ...section.padding, [device]: newValue }
                  }
                });
              }}
            />
            <Spacer />
            <PanelRow>
              <Label className="">{__("Margin", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.margin[device]}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    margin: { ...section.margin, [device]: newValue }
                  }
                });
              }}
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Feature Items", "section-collection")}
            initialOpen={false}
          >
            <UnitControl
              label={__("Items Gap", "section-collection")}
              value={style?.itemGap}
              onChange={(newValues) => {
                setAttributes({ style: { ...style, itemGap: newValues } });
              }}
            />

            <Spacer />

            <SolidBackground
              label={__("Item Background Color", "section-collection")}
              value={style?.bg}
              onChange={(value) => {
                setAttributes({ style: { ...style, bg: value } })
              }}
            />

            <Spacer />

            <ShadowControl
              label={__("Item Shodow", "section-collection")}
              defaults={[{ color: 'rgba(145, 158, 171, 0.16)' }]}
              value={style?.shadow}
              onChange={(shado) => {
                setAttributes({ style: { ...style, shadow: shado } })
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Radius", "section-collection")}
              values={style?.radius}
              resetValues={resetRadius}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, radius: newValue } });
              }}
            />
            <Spacer />

            <BoxControl
              label={__("Item Padding", "section-collection")}
              values={style?.padding}
              resetValues={resetItemPadding}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, padding: newValue } });
              }}
            />

            <Spacer />

            <UnitControl
              label={__("Item Gap", "section-collection")}
              value={style?.gap}
              onChange={(newValues) => {
                setAttributes({ style: { ...style, gap: newValues } });
              }}
            />

            <Spacer />

            <UnitControl
              label={__("Icon Height", "section-collection")}
              value={style?.icon?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, icon: { ...style.icon, height: newHeight } } }) }}
            />
            <Spacer />

            <ColorControl
              label={__("Icon Color", "section-collection")}
              defaultColor="#d4dce4"
              value={style?.icon?.color}
              onChange={(col) => { setAttributes({ style: { ...style, icon: { ...style.icon, color: col } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="#fff"
              value={style?.title?.color}
              onChange={(col) => { setAttributes({ style: { ...style, title: { ...style.title, color: col } } }) }}
            />

            <Typography
              label={__('Title Typography:', 'section-collection')}
              value={style?.title?.typo}
              defaults={{
                fontSize: { desktop: 18, tablet: 18, mobile: 18 },
              }}
              onChange={(typ) => { setAttributes({ style: { ...style, title: { ...style.title, typo: typ } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Description Color", "section-collection")}
              defaultColor="#DEE2E6"
              value={style?.des?.color}
              onChange={(col) => {
                setAttributes({
                  style: { ...style, des: { ...style.des, color: col } },
                });
              }}
            />
            <Spacer />
            <Typography
              label={__('Description Typography:', 'section-collection')}
              defaults={{
                fontSize: { desktop: 16, tablet: 16, mobile: 16 },
              }}
              value={style?.des?.typo}
              onChange={(typ) => { setAttributes({ style: { ...style, des: { ...style.des, typo: typ } } }) }}
            />

          </PanelBody>
        </>
      )
      }

      {theme === "theme-3" && (
        <>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Background", "section-collection")}
            initialOpen={false}
          >

            <Background
              label={__("Background", "section-collection")}
              value={section?.background}
              onChange={(newBg) => {
                setAttributes({
                  section: {
                    ...section, background: newBg,
                  },
                });
              }}
            />

            <Spacer />
            <PanelRow>
              <Label className="">{__("Padding", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.padding[device]}
              resetValues={resetPadding}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    padding: { ...section.padding, [device]: newValue }
                  }
                });
              }}
            />
            <Spacer />
            <PanelRow>
              <Label className="">{__("Margin", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.margin[device]}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    margin: { ...section.margin, [device]: newValue }
                  }
                });
              }}
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Items", "section-collection")}
            initialOpen={false}
          >
            <SolidBackground
              label={__("Item Background Color", "section-collection")}
              value={style?.bg}
              onChange={(value) => {
                setAttributes({ style: { ...style, bg: value } })
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Radius", "section-collection")}
              values={style?.radius}
              resetValues={resetRadius}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, radius: newValue } });
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Padding", "section-collection")}
              values={style?.padding}
              resetValues={resetItem3Padding}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, padding: newValue } });
              }}
            />
            <Spacer />

            <UnitControl
              label={__("Button Height", "section-collection")}
              value={style?.iconButton?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, iconButton: { ...style.iconButton, height: newHeight } } }) }}
            />
            <Spacer />
            <ColorControl
              label={__("Button Bg", "section-collection")}
              defaultColor="rgba(18, 17, 17, 0.6)"
              value={style?.iconButton?.colorBg}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, iconButton: { ...style.iconButton, colorBg: newcolor } },
                });
              }}
            />
            <Spacer />
            <BorderControl
              label={__("Border Type", "section-collection")}
              defaults={borderDefaultVal}
              value={style?.iconButton?.border}
              onChange={(newSize) => { setAttributes({ style: { ...style, iconButton: { ...style.iconButton, border: newSize } } }) }}
            />

            <Spacer />

            <UnitControl
              label={__("Icon Height", "section-collection")}
              value={style?.icon?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, icon: { ...style.icon, height: newHeight } } }) }}
            />
            <Spacer />

            <ColorControl
              label={__("Icon Color", "section-collection")}
              defaultColor="rgba(252, 252, 253,1)"
              value={style?.icon?.color}
              onChange={(col) => { setAttributes({ style: { ...style, icon: { ...style.icon, color: col } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="rgb(252, 252, 253)"
              value={style?.title?.color}
              onChange={(col) => { setAttributes({ style: { ...style, title: { ...style.title, color: col } } }) }}
            />

            <Typography
              label={__('Title Typography:', 'section-collection')}
              value={style?.title?.typo}
              defaults={{
                fontSize: { desktop: 20, tablet: 16, mobile: 16 },
              }}
              onChange={(typ) => { setAttributes({ style: { ...style, title: { ...style.title, typo: typ } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Description Color", "section-collection")}
              defaultColor="rgba(252, 252, 253, 0.7)"
              value={style?.des?.color}
              onChange={(col) => {
                setAttributes({
                  style: { ...style, des: { ...style.des, color: col } },
                });
              }}
            />
            <Spacer />
            <Typography
              label={__('Description Typography:', 'section-collection')}
              defaults={{
                fontSize: { desktop: 16, tablet: 14, mobile: 14 },
              }}
              value={style?.des?.typo}
              onChange={(typ) => { setAttributes({ style: { ...style, des: { ...style.des, typo: typ } } }) }}
            />

          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Items Hover ", "section-collection")}
            initialOpen={false}
          >
            <ColorControl
              label={__("Icon Color ", "section-collection")}
              defaultColor="rgba(9, 10, 12, 1)"
              value={style?.icon?.hoverColor}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, icon: { ...style.icon, hoverColor: newcolor } },
                });
              }}
            />
            <Spacer />
            <ColorControl
              label={__("Button Bg", "section-collection")}
              defaultColor="rgba(246, 92, 52,1)"
              value={style?.iconButton?.hoverBg}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, iconButton: { ...style.iconButton, hoverBg: newcolor } },
                });
              }}
            />

            <Spacer />
            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="rgba(246, 92, 52, 1)"
              value={style?.title?.hoverColor}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, title: { ...style.title, hoverColor: newcolor } },
                });
              }}
            />


          </PanelBody>
        </>
      )
      }

      {theme === "theme-4" && (
        <>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Background", "section-collection")}
            initialOpen={false}
          >

            <Background
              label={__("Background", "section-collection")}
              value={section?.background}
              onChange={(newBg) => {
                setAttributes({
                  section: {
                    ...section, background: newBg,
                  },
                });
              }}
            />

            <Spacer />
            <PanelRow>
              <Label className="">{__("Padding", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.padding[device]}
              resetValues={resetPadding}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    padding: { ...section.padding, [device]: newValue }
                  }
                });
              }}
            />
            <Spacer />
            <PanelRow>
              <Label className="">{__("Margin", "section-collection")}</Label>
              <Device />
            </PanelRow>
            <BoxControl
              values={section?.margin[device]}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({
                  section: {
                    ...section,
                    margin: { ...section.margin, [device]: newValue }
                  }
                });
              }}
            />
          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Items", "section-collection")}
            initialOpen={false}
          >

            <BoxControl
              label={__("Items margin", "section-collection")}
              values={style?.margin}
              resetValues={resetMargin}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, margin: newValue } });
              }}
            />
            <Spacer />

            <BoxControl
              label={__("Items padding", "section-collection")}
              values={style?.featureFourPadding}
              resetValues={resetValues}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, featureFourPadding: newValue } });
              }}
            />
            <Spacer />

            <SolidBackground
              label={__("Item Background Color", "section-collection")}
              value={style?.bg}
              onChange={(value) => {
                setAttributes({ style: { ...style, bg: value } })
              }}
            />

            <ColorControl
              label={__("Item Border Color", "section-collection")}
              defaultColor="rgb(247, 247, 247)"
              value={style?.borderColor}
              onChange={(value) => {
                setAttributes({ style: { ...style, borderColor: value } })
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Radius", "section-collection")}
              values={style?.radius}
              resetValues={resetRadius}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, radius: newValue } });
              }}
            />

            <Spacer />

            <BoxControl
              label={__("Item Padding", "section-collection")}
              values={style?.padding}
              resetValues={resetItem3Padding}
              onChange={(newValue) => {
                setAttributes({ style: { ...style, padding: newValue } });
              }}
            />

            <Spacer />

            <UnitControl
              label={__("Icon Container Height", "section-collection")}
              value={style?.iconButton?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, iconButton: { ...style.iconButton, height: newHeight } } }) }}
            />
            <Spacer />
            <ColorControl
              label={__("Icon Container  Bg", "section-collection")}
              defaultColor="rgba(18, 17, 17, 0.6)"
              value={style?.iconButton?.colorBg}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, iconButton: { ...style.iconButton, colorBg: newcolor } },
                });
              }}
            />
            <Spacer />
            <BorderControl
              label={__("Border Type", "section-collection")}
              defaults={borderDefaultVal}
              value={style?.iconButton?.border}
              onChange={(newSize) => { setAttributes({ style: { ...style, iconButton: { ...style.iconButton, border: newSize } } }) }}
            />

            <Spacer />


            <UnitControl
              label={__("Icon Height", "section-collection")}
              value={style?.icon?.height}
              onChange={(newHeight) => { setAttributes({ style: { ...style, icon: { ...style.icon, height: newHeight } } }) }}
            />
            <Spacer />

            <ColorControl
              label={__("Icon Color", "section-collection")}
              defaultColor="rgb(252, 252, 253)"
              value={style?.icon?.color}
              onChange={(col) => { setAttributes({ style: { ...style, icon: { ...style.icon, color: col } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="rgba(252, 252, 253, 0.9)"
              value={style?.title?.color}
              onChange={(col) => { setAttributes({ style: { ...style, title: { ...style.title, color: col } } }) }}
            />
            <Spacer />
            <Typography
              label={__('Title Typography:', 'section-collection')}
              value={style?.title?.typo}
              defaults={{
                fontSize: { desktop: 20, tablet: 16, mobile: 16 },
              }}
              onChange={(typ) => { setAttributes({ style: { ...style, title: { ...style.title, typo: typ } } }) }}
            />

            <Spacer />

            <ColorControl
              label={__("Description Color", "section-collection")}
              defaultColor="rgba(252, 252, 253, 0.7)"
              value={style?.des?.color}
              onChange={(col) => {
                setAttributes({
                  style: { ...style, des: { ...style.des, color: col } },
                });
              }}
            />
            <Spacer />
            <Typography
              key={JSON.stringify(style?.des?.typo)}
              label={__('Description Typography:', 'section-collection')}
              defaults={{
                fontSize: { desktop: 18, tablet: 14, mobile: 14 }
              }}
              value={style?.des?.typo}
              onChange={(typ) => { setAttributes({ style: { ...style, des: { ...style.des, typo: typ } } }) }}
            />

          </PanelBody>

          <PanelBody
            className="bPlPanelBody"
            title={__("Features Items Hover ", "section-collection")}
            initialOpen={false}
          >
            <ColorControl
              label={__("Icon Color ", "section-collection")}
              defaultColor="rgba(9, 10, 12, 1)"
              value={style?.icon?.hoverColor}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, icon: { ...style.icon, hoverColor: newcolor } },
                });
              }}
            />
            <Spacer />
            <ColorControl
              label={__("Button Bg", "section-collection")}
              defaultColor="rgb(199, 247, 47)"
              value={style?.iconButton?.hoverBg}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, iconButton: { ...style.iconButton, hoverBg: newcolor } },
                });
              }}
            />

            <Spacer />
            <ColorControl
              label={__("Title Color", "section-collection")}
              defaultColor="rgb(199, 247, 47)"
              value={style?.title?.hoverColor}
              onChange={(newcolor) => {
                setAttributes({
                  style: { ...style, title: { ...style.title, hoverColor: newcolor } },
                });
              }}
            />


          </PanelBody>
        </>
      )
      }
    </>
  );
};

export default Style;
