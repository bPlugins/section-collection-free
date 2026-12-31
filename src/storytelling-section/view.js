import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import StorytellingSection from './Components/Common/StorytellingSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-storytelling-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<StorytellingSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});