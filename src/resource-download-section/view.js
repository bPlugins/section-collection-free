import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ResourceDownloadSection from './Components/Common/ResourceDownloadSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-resource-download-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<ResourceDownloadSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});