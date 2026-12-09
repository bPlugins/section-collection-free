import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import FeatureOverviewSection from './Components/Common/FeatureOverviewSection';

document.addEventListener('DOMContentLoaded', () => {
	const featureOverviewSectionEls = document.querySelectorAll(
    ".wp-block-feature-overview-feature-overview-section"
  );
	featureOverviewSectionEls.forEach(featureOverviewSectionEl => {
		const attributes = JSON.parse(featureOverviewSectionEl.dataset.attributes);
		const innerContent = JSON.parse(featureOverviewSectionEl.dataset.content);
		

		createRoot(featureOverviewSectionEl).render(
      <>
        <Style attributes={attributes} id={featureOverviewSectionEl.id} />
				<FeatureOverviewSection {...{ attributes, innerContent}}/>
      </>
    );

		featureOverviewSectionEl?.removeAttribute('data-attributes');
	});
});