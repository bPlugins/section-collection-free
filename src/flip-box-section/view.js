import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FlipBox from './Components/Common/FlipBox';

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-scfbs-flip-box-section"
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(<>
			<Style attributes={attributes} id={blockNameEl.id} />

			<FlipBox {...{attributes}} />
		</>);

		blockNameEl?.removeAttribute('data-attributes');
	});
});