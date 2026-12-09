import { __ } from "@wordpress/i18n";

import {
  FormToggle,
  PanelBody,
  SelectControl,
  __experimentalNumberControl as NumberControl,
  Flex,
} from "@wordpress/components";
import { themeSwitch, updateData } from "../../../../utils/functions";
import { ItemsPanel, Label } from "../../../../../../../bpl-tools/Components";
import TickerSetting from "../Panel/TickerSetting";
import { assetUrl } from '../../../../../utils/assets';

const General = ({ attributes, setAttributes, device }) => {
  const { options, selectTheme } = attributes;

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Themes", "section-collection")}
        initialOpen={false}
      >
        <Flex align="center">
          <Label className="mt0">Select A Theme</Label>
          <SelectControl
            label={__("Select A Theme", "section-collection")}
            hideLabelFromVision
            value={selectTheme}
            onChange={(value) =>
              setAttributes(themeSwitch(value, attributes, device))
            }
            options={[
              { value: null, label: "Select a Theme", disabled: true },
              { value: "theme1", label: "Theme-1" },
              { value: "theme2", label: "Theme-2" },
              { value: "theme3", label: "Theme-3" },
            ]}
          />
        </Flex>
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Tickers", "section-collection")}
        initialOpen={false}
      >
        <ItemsPanel
          itemLabel="Ticker"
          attributes={attributes}
          newItem={{
            name: "Social Media",
            icon: "<svg stroke='currentColor' fill='currentColor' strokeWidth='0' viewBox='0 0 512 512'  xmlns='http://www.w3.org/2000/svg'><path d='M25.45 63.043l-4.364 17.463 8.73 2.18L90.44 97.846l29.402 44.1 62.44 187.32-36.845 73.693h17.827c-2.086 4.238-3.264 8.99-3.264 14 0 17.567 14.433 32 32 32s32-14.433 32-32c0-5.01-1.178-9.762-3.264-14h102.528c-2.086 4.238-3.264 8.99-3.264 14 0 17.567 14.433 32 32 32s32-14.433 32-32c0-5.01-1.178-9.762-3.264-14H393v-18H174.562l23-46h192.924l70-210h-327.67L101.56 82.07 34.183 65.227l-8.733-2.184zm115.038 83.914H231v46h-75.178l-15.334-46zm108.512 0h78v46h-78v-46zm96 0h90.512l-15.334 46H345v-46zm-183.18 64H231v46h-53.846l-15.334-46zm87.18 0h78v46h-78v-46zm96 0h69.18l-15.334 46H345v-46zm-161.846 64H231v46h-32.514l-15.332-46zm65.846 0h78v46h-78v-46zm96 0h47.846l-15.332 46H345v-46zm-153 128c7.84 0 14 6.16 14 14s-6.16 14-14 14-14-6.16-14-14 6.16-14 14-14zm160 0c7.84 0 14 6.16 14 14s-6.16 14-14 14-14-6.16-14-14 6.16-14 14-14z'></path></svg>",
            link: "",
            image: assetUrl( 'images/ticker/icon-star-1.webp' ),
          }}
          setAttributes={setAttributes}
          arrKey="trickers"
          design="sortable"
          ItemSettings={TickerSetting}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "section-collection")}
        initialOpen={false}
      >
        <Label>
          Mouse Hover Animation Stop{" "}
          <FormToggle
            checked={options?.hoverStop}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.hoverStop, "hoverStop"),
              })
            }
          />{" "}
        </Label>
        <Label>
          Fog Effect{" "}
          <FormToggle
            checked={options.effect}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options.effect, "effect"),
              })
            }
          />{" "}
        </Label>

        <Label>
          Pulser Effect{" "}
          <FormToggle
            checked={options?.pulserAnimation}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.pulserAnimation,
                  "pulserAnimation",
                ),
              })
            }
          />{" "}
        </Label>
        <Label>
          Link Open New Tab{" "}
          <FormToggle
            checked={options.newTab}
            onChange={() =>
              setAttributes({
                options: updateData(options, !options?.newTab, "newTab"),
              })
            }
          />{" "}
        </Label>

        <Label>
          Animation Duration(s){" "}
          <NumberControl
            onChange={(e) =>
              setAttributes({
                options: updateData(options, e, "animationDuration"),
              })
            }
            isDragEnabled
            isShiftStepEnabled
            shiftStep={1}
            step={1}
            min={1}
            value={options?.animationDuration}
          />
        </Label>

        <Label>
          Direction{" "}
          <SelectControl
            value={options?.firstColumnDirection}
            onChange={(value) => {
              setAttributes({
                options: updateData(options, value, "firstColumnDirection"),
              });
            }}
            options={[
              { value: null, label: "Select a Direction", disabled: true },
              { value: "right", label: "Right" },
              { value: "left", label: "Left" },
            ]}
          />
        </Label>

        <Label>
          {" "}
          Double Column
          <FormToggle
            checked={options?.duplicateColumn}
            onChange={() =>
              setAttributes({
                options: updateData(
                  options,
                  !options?.duplicateColumn,
                  "duplicateColumn",
                ),
              })
            }
          />{" "}
        </Label>
        {options?.duplicateColumn && (
          <Label>
            Direction{" "}
            <SelectControl
              value={options?.secondeColumnDirection}
              onChange={(value) => {
                setAttributes({
                  options: updateData(options, value, "secondeColumnDirection"),
                });
              }}
              options={[
                { value: null, label: "Select a Direction", disabled: true },
                { value: "right", label: "Right" },
                { value: "left", label: "Left" },
              ]}
            />
          </Label>
        )}
      </PanelBody>
    </>
  );
};

export default General;
