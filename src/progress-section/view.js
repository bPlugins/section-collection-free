import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ProgressDashboard from './Components/Common/ProgressDashboard';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-progress-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<ProgressDashboard {...{attributes}} blockId={blockNameEl.id} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});