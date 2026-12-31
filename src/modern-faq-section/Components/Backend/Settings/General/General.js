import { __ } from '@wordpress/i18n';

import {
  PanelBody,
  __experimentalInputControl as InputControl,
  TextareaControl,
  Flex,
} from "@wordpress/components";
import { BoxControl as BControl } from '../../../../../utils/wpComponents';
import { updateData } from '../../../../utils/functions';
import { BoxControl, Device, ItemsPanel, Label } from '../../../../../../../bpl-tools/Components';
import Items from '../../faqItems/Items';


const General = ({ attributes, setAttributes, device }) => {
  const { faqHeader, layout } = attributes;
  const { section, container } = layout || {};

  

  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Layout Settings", "section-collection")}
        initialOpen={true}
      >
        <Flex className="mb5">
          <Label className="mt0">{ __( 'Section Margin', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={section.margin[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "section", "margin", device),
            })
          }
        />

        <Flex className="mb5 mt10">
          <Label className="mt0">{ __( 'Section Padding', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={section.padding[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "section", "padding", device),
            })
          }
        />

        {/* <Flex className="mb5 mt10">
          <Label className="mt0">Section Min Height</Label>
          <Device />
        </Flex>
        <UnitControl
          value={section.minHeight[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "section",
                "minHeight",
                device
              ),
            })
          }
        /> */}

        <Flex className="mt10 mb5">
          <Label className="mt0">{ __( 'Container Margin', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={container.margin[device]}
          onChange={(values) =>
            setAttributes({
              layout: updateData(layout, values, "container", "margin", device),
            })
          }
        />
        <Flex className="mt5 mb5">
          <Label className="mt0">{ __( 'Container Padding', 'section-collection' ) }</Label>
          <Device />
        </Flex>
        <BoxControl
          values={container.padding[device]}
          className='mb10'
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "container",
                "padding",
                device
              ),
            })
          }
        />
        <BControl
          label={__("Content Border Radius", "section-collection")}
          allowReset={false}
          values={container.borderRadius}
          onChange={(values) =>
            setAttributes({
              layout: updateData(
                layout,
                values,
                "container",
                "borderRadius",
              ),
            })
          }
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("FAQ Data", "section-collection")}
        initialOpen={false}
      >
        <InputControl
          className="mt10"
          label={__("Title", "section-collection")}
          placeholder={__("title...", "section-collection")}
          value={faqHeader?.title}
          onChange={(value) =>
            setAttributes({
              faqHeader: updateData(faqHeader, value, "title"),
            })
          }
        />
        <TextareaControl
          className="mt10"
          label={__("Sub Title", "section-collection")}
          placeholder={__("sub title...", "section-collection")}
          value={faqHeader?.subTitle}
          onChange={(value) =>
            setAttributes({
              faqHeader: updateData(faqHeader, value, "subTitle"),
            })
          }
        />
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="faqData"
          newItem={{
            category: "new",
            title: "New Questions",
            items: [
              {
                question: "What services do you offer?",
                answer:
                  "We offer a comprehensive range of services including web development, cloud solutions, digital marketing, and technical support. Our team of experts is dedicated to providing high-quality solutions tailored to your specific needs.",
              },
              {
                question: "How can I contact customer support?",
                answer:
                  "You can reach our customer support team through multiple channels: email at support@example.com, phone at +1 (555) 123-4567, or through our live chat feature available 24/7 on our website.",
              },
            ],
          }}
          ItemSettings={Items}
          title="title"
          design="sortable"
        />
      </PanelBody>
    </>
  );
}

export default General