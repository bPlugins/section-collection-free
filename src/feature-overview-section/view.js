import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FeatureOverviewSection from './Components/Common/FeatureOverviewSection';
import { cssId } from '../utils/cssSafe';
import { innerContentOf } from '../utils/security';

document.addEventListener('DOMContentLoaded', () => {
	const featureOverviewSectionEls = document.querySelectorAll(
    ".wp-block-feature-overview-feature-overview-section"
  );
	featureOverviewSectionEls.forEach(featureOverviewSectionEl => {
		const attributes = JSON.parse(featureOverviewSectionEl.dataset.attributes);
		const innerContent = innerContentOf(featureOverviewSectionEl);
		

		createRoot(featureOverviewSectionEl).render(
      <>
        <Style attributes={attributes} id={cssId(featureOverviewSectionEl.id)} />
				<FeatureOverviewSection {...{ attributes, innerContent}}/>
      </>
    );

		featureOverviewSectionEl?.removeAttribute('data-attributes');
	});
});