import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import RecommendationSection from './Components/Common/RecommendationSection';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-recommendation-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<RecommendationSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});