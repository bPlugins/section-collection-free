import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import VideoShowcaseSection from './Components/Common/VideoShowcaseSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-video-showcase-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<VideoShowcaseSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});