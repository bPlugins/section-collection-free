import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FilterableShowcaseSection from './Components/Common/FilterableShowcaseSection';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-filterable-showcase-section",
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<FilterableShowcaseSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});