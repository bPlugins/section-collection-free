import { __ } from "@wordpress/i18n";
import { ItemsPanel } from "../../../../../../../bpl-tools/Components";
import {
  Flex,
  FlexBlock,
  PanelBody,
  FormToggle,
  FlexItem,
  __experimentalNumberControl as NumberControl,
  SelectControl,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import { useState } from "react";
import Items from "../../items/Items";
import { updateData } from "../../../../../../../bpl-tools/utils/functions";
import { assetUrl } from '../../../../../utils/assets';

const General = ({ attributes, setAttributes }) => {
  const {
    autoPlay,
    sliderEffect,
    navigationBtn,
    keyboardControl,
    loop,
    width,
    height,
    options
  } = attributes;



  const [unitType, setUnitType] = useState("%");
  const [unitType2, setUnitType2] = useState("px");

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <UnitControl
          label={__("Max Width", "section-collection")}
          max={unitType === "%" ? 100 : undefined}
          min={1}
          step={1}
          onChange={(value) => setAttributes({ width: value })}
          value={width}
          unit={unitType}
          onUnitChange={(newUnit) => setUnitType(newUnit)}
        />
        <UnitControl
          className="mt10"
          label={__("Min Height", "section-collection")}
          max={unitType2 === "%" ? 100 : undefined}
          min={1}
          step={1}
          onChange={(value) => setAttributes({ height: value })}
          value={height}
          unit={unitType2 === "%" ? "px" : unitType2}
          onUnitChange={(newUnit) => setUnitType2(newUnit)}
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Slides", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="slides"
          newItem={{
            image:
              assetUrl( 'images/defaults/pexels-brunxs-37779331-1-scaled.webp' ),
            heading: "New Slide",
            content:
              "Holisticly reconceptualize long-term high-impact technologies after reliable information. Synergistically reintermediate.",
            button: {
              status: false,
              title: "Click Now",
              url: "#",
            },
            bgImgOn: true,
            bgColor: "#fff",
          }}
          ItemSettings={Items}
          title="heading"
          design="sortable"
        />
      </PanelBody>
      {/* <PanelBody
        className="bPlPanelBody"
        title={__("Sliders", "section-collection")}
        initialOpen={false}
      >
        {sliders.map((slider, index) => {
          return (
            <PanelBody
              key={index}
              title={__(`slider ${index + 1}`, "section-collection")}
              initialOpen={false}
            >
              <InputControl
                label={__("Heading", "section-collection")}
                value={slider.heading}
                onChange={(val) => {
                  const newSliders = [...sliders];
                  const updatedSlider = { ...newSliders[index], heading: val };
                  newSliders[index] = updatedSlider;
                  setAttributes({ sliders: newSliders });
                }}
              />

              <TextareaControl
                label={__("Content", "section-collection")}
                value={slider.content}
                onChange={(val) => {
                  const newSliders = [...sliders];
                  const updatedSlider = { ...newSliders[index], content: val };
                  newSliders[index] = updatedSlider;
                  setAttributes({ sliders: newSliders });
                }}
              />

              <Flex>
                <FlexItem>
                  <p>BackGround Image</p>{" "}
                </FlexItem>
                <FlexBlock>
                  <FormToggle
                    checked={slider.bgImgOn}
                    onChange={() => {
                      const newSliders = [...sliders];
                      newSliders[index] = {
                        ...newSliders[index],
                        bgImgOn: !slider.bgImgOn,
                      };
                      setAttributes({ sliders: newSliders });
                    }}
                  />
                </FlexBlock>
              </Flex>
              {slider.bgImgOn ? (
                <>
                  <Flex className="b-gen-flex" justify="center" align="end">
                    <FlexBlock>
                      <InputControl
                        label={__("Image", "section-collection")}
                        value={slider.image}
                        onChange={(val) => {
                          const newSliders = [...sliders];
                          newSliders[index] = {
                            ...newSliders[index],
                            image: val,
                          };
                          setAttributes({ sliders: newSliders });
                        }}
                      />
                    </FlexBlock>
                    <FlexItem>
                      <MediaUpload
                        onSelect={(media) => {
                          const newSliders = [...sliders];
                          newSliders[index] = {
                            ...newSliders[index],
                            image: media.url,
                          };
                          setAttributes({ sliders: newSliders });
                        }}
                        allowedTypes={["image"]}
                        value={slider.image}
                        render={({ open }) => (
                          <IconButton
                            onClick={open}
                            icon="upload"
                            className="editor-media-placeholder_button is-button is-default is-large"
                          ></IconButton>
                        )}
                      />
                    </FlexItem>
                  </Flex>
                </>
              ) : (
                <>
                  <ColorPicker
                    color={"#f00"}
                    values={slider.bgColor}
                    onChange={(val) => handleBgColor(val, index)}
                  />
                </>
              )}
              <Flex>
                <FlexBlock>
                  <Button
                    variant="secondary"
                    onClick={() => handelCoppy(slider)}
                  >
                    Coppy Slider
                  </Button>
                </FlexBlock>
                <FlexBlock>
                  <Button
                    className="deleteBtn"
                    onClick={() => {
                      const filteredItems = sliders.filter(
                        (item, i) => i !== index
                      );
                      setAttributes({ sliders: filteredItems });
                    }}
                  >
                    Remove
                  </Button>
                </FlexBlock>
              </Flex>
            </PanelBody>
          );
        })}
        <Button onClick={handleAddSlider} variant="primary">
          Add Slider
        </Button>
      </PanelBody> */}
      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "section-collection")}
        initialOpen={false}
      >
        <Flex className="bPlFlex">
          <FlexItem>
            <p>Auto Play Status</p>
          </FlexItem>
          <FlexBlock>
            <FormToggle
              checked={autoPlay.status}
              onChange={() => {
                setAttributes({
                  autoPlay: { ...autoPlay, status: !autoPlay.status },
                });
              }}
            />
          </FlexBlock>
        </Flex>
        {autoPlay.status && (
          <>
            <NumberControl
              label={__("Delay (ms)", "section-collection")}
              onChange={(value) =>
                setAttributes({ autoPlay: { ...autoPlay, delay: value } })
              }
              value={autoPlay.delay}
            />

            <Flex className="bPlFlex">
              <FlexItem>
                <p>Disable On Interaction</p>
              </FlexItem>
              <FlexBlock>
                <FormToggle
                  checked={autoPlay.disableOnInteraction}
                  onChange={() => {
                    setAttributes({
                      autoPlay: {
                        ...autoPlay,
                        disableOnInteraction: !autoPlay.disableOnInteraction,
                      },
                    });
                  }}
                />
              </FlexBlock>
            </Flex>
          </>
        )}

        <SelectControl
          label={__("Slide Effect", "section-collection")}
          value={sliderEffect}
          onChange={(effect) => {
            setAttributes({ sliderEffect: effect });
          }}
          options={[
            { value: null, label: "Choose an effect", disabled: true },
            { value: "slide", label: "Slide" },
            { value: "fade", label: "Fade" },
            { value: "coverflow", label: "Coverflow" },
            { value: "flip", label: "Flip" },
            { value: "cards", label: "Cards" },
          ]}
        />

        <Flex className="bPlFlex">
          <FlexItem>
            <p>Navigation Button</p>
          </FlexItem>
          <FlexBlock>
            <FormToggle
              checked={navigationBtn}
              onChange={() => {
                setAttributes({ navigationBtn: !navigationBtn });
              }}
            />
          </FlexBlock>
        </Flex>
        <Flex className="bPlFlex">
          <FlexItem>
            <p>Keyboard Control</p>
          </FlexItem>
          <FlexBlock>
            <FormToggle
              checked={keyboardControl}
              onChange={() => {
                setAttributes({ keyboardControl: !keyboardControl });
              }}
            />
          </FlexBlock>
        </Flex>
        <Flex className="bPlFlex">
          <FlexItem>
            <p>Loop</p>
          </FlexItem>
          <FlexBlock>
            <FormToggle
              checked={loop}
              onChange={() => {
                setAttributes({ loop: !loop });
              }}
            />
          </FlexBlock>
        </Flex>
        <Flex justify="start" align="center" gap={2}>
          <FormToggle
            checked={options?.isNewTab}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.isNewTab, "isNewTab"),
              })
            }
          />
          <p className="mt10">Link open in new tab</p>
        </Flex>
      </PanelBody>
    </>
  );
};

export default General;
