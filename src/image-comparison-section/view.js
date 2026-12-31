import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ImageComparisonSection from './Components/Common/ImageComparisonSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-image-comparison-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<ImageComparisonSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});