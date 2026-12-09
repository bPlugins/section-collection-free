import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import MultiTabTimelineSection from './Components/Common/MunlitTabTimelineSection';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-multi-tab-timeline-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<MultiTabTimelineSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});