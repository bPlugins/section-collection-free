import { updateData } from '../../../utils/functions'
import { __ } from "@wordpress/i18n";
import {
  Flex,
  FlexBlock,
  FlexItem,
  __experimentalInputControl as InputControl,
  __experimentalNumberControl as NumberControl,
} from "@wordpress/components";
import { ColorControl, Label } from '../../../../../../bpl-tools/Components';

const Items = ({ attributes, setAttributes, index }) => {
  const {chartData } = attributes || []
  return (
    <div>
      <Flex className="mt10">
        <FlexItem>
          <Label className="mt0">{ __( 'Label', 'section-collection' ) }</Label>
        </FlexItem>
        <FlexBlock>
        <InputControl
        placeholder={__("label...", "section-collection")}
        value={chartData[index]?.label}
        onChange={(value) =>
        setAttributes({
          chartData: updateData(chartData, value, index, "label"),
            })
          }
        />
        </FlexBlock>
      </Flex>
      <Flex className="mt10">
        <FlexItem>
          <Label className="mt0">{ __( 'Value', 'section-collection' ) }</Label>
        </FlexItem>
        <FlexBlock>
        <NumberControl
        placeholder={__("value...", "section-collection")}
        value={chartData[index]?.value}
        onChange={(value) =>
        setAttributes({
          chartData: updateData(chartData, value, index, "value"),
            })
          }
        />
        </FlexBlock>
      </Flex>
        <ColorControl
        value={chartData[index]?.color}
        onChange={(value) =>
        setAttributes({
          chartData: updateData(chartData, value, index, "color"),
            })
          }
        />
    </div>
  )
}

export default Items

