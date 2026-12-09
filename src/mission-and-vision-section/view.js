import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import MissionAndVisionSection from './Components/Common/MissionAndVisionSection';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-mission-and-vision-section"
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<MissionAndVisionSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});