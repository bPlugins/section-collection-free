import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import BrandSponsorSection from './Components/Common/BrandSponsorSection';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-bpsc-brand-sponsor-section"
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<BrandSponsorSection {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});