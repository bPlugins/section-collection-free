import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FloatingCTASection from './Components/Common/FloatingCTASection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-floating-cta-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={cssId(blockNameEl.id)} />

        <FloatingCTASection
          isBackend={false} // or omit, default is false
          attributes={attributes}
          blockId={blockNameEl.id}
          showTooltip={true}
        />
      </>,
    );

		blockNameEl?.removeAttribute('data-attributes');
	});
});