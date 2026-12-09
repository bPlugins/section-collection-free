import { useBlockProps } from "@wordpress/block-editor";
import {withSelect} from "@wordpress/data"
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import{ Suspense, lazy } from "react";
import TagBuilder from "./tagBuilder/TagBuilder";
import { __ } from "@wordpress/i18n";
const ModernFAQSection = lazy(() => import("../Common/ModernFAQSection"));


const Edit = (props) => {
  const { attributes, setAttributes, clientId, device } = props;
  const isBackend = true;

  return (
    <>
      <Settings {...{ attributes, setAttributes, device }} />

      <div {...useBlockProps({ draggable: false })}>
        <Style attributes={attributes} id={`block-${clientId}`} />

        <Suspense fallback={<p>{__("Loading FAQs…", "section-collection")}</p>}>
          <ModernFAQSection {...{ attributes, setAttributes, isBackend }} Tag={TagBuilder} />
        </Suspense>
      </div>
    </>
  );
};
export default withSelect((select) => {
  const { getDeviceType } = select("core/editor");
  return {
    device: getDeviceType()?.toLowerCase(),
  };
})(Edit);
