import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import FeatureDetails from "./Components/Common/feature-details/FeatureDetails";
import { cssId } from '../utils/cssSafe';

document.addEventListener("DOMContentLoaded", () => {
  const blockNameEls = document.querySelectorAll(
    ".wp-block-feature-details-feature-details"
  );
  blockNameEls.forEach((blockNameEl) => {
    const attributes = JSON.parse(blockNameEl.dataset.attributes);

    createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={cssId(blockNameEl.id)} />
        <div className="featureDetailsMain">
          <FeatureDetails attributes={attributes} isBackend={false} />
        </div>
      </>
    );

    blockNameEl?.removeAttribute("data-attributes");
  });
});
