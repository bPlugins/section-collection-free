import { createRoot } from "react-dom/client";
import "./style.scss";
import Style from "./Components/Common/Style";
import GalaxyTeam from "./Components/Frontend/Cards";
import { cssId } from '../utils/cssSafe';

document.addEventListener("DOMContentLoaded", () => {
  const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-orbiting-team-section",
  );
  blockNameEls.forEach((blockNameEl) => {
    const attributes = JSON.parse(blockNameEl.dataset.attributes);

    createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={cssId(blockNameEl.id)} />
        <GalaxyTeam attributes={attributes} />
      </>,
    );

    blockNameEl?.removeAttribute("data-attributes");
  });
});
