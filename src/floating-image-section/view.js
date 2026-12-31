import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FloatingImageSection from './Components/Common/FloatingImageSection';
import { cssId } from '../utils/cssSafe';
import { innerContentOf } from '../utils/security';

document.addEventListener('DOMContentLoaded', () => {
	const featureOverviewSectionEls = document.querySelectorAll(
    ".wp-block-bpsc-floating-image-section"
  );
	featureOverviewSectionEls.forEach(featureOverviewSectionEl => {
		const attributes = JSON.parse(featureOverviewSectionEl.dataset.attributes);
		const innerContent = innerContentOf(featureOverviewSectionEl);
		createRoot(featureOverviewSectionEl).render(
      <>
        <Style attributes={attributes} id={cssId(featureOverviewSectionEl.id)} />
				<FloatingImageSection {...{ attributes, innerContent}}/>
      </>
    );

		featureOverviewSectionEl?.removeAttribute('data-attributes');
	});
});