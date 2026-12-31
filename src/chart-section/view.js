import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import ChartSection from './Components/Common/ChartSection';
import { cssId } from '../utils/cssSafe';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-chart-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={cssId(blockNameEl.id)} />

			<ChartSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});