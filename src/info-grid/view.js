import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import InfoGrid from "./Components/Common/info-grid/InfoGrid";
import { cssId } from '../utils/cssSafe';

document.addEventListener("DOMContentLoaded", () => {
  const blockNameEls = document.querySelectorAll(
    ".wp-block-info-grid-info-grid"
  );
  blockNameEls.forEach((blockNameEl) => {
    const attributes = JSON.parse(blockNameEl.dataset.attributes);

    createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={cssId(blockNameEl.id)} />

        <InfoGrid attributes={attributes} />
      </>
    );

    blockNameEl?.removeAttribute("data-attributes");
  });
});
