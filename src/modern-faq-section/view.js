import { createRoot } from 'react-dom/client';
import './style.scss';
import Style from './Components/Common/Style';
import { Suspense, lazy } from "react";
import { __ } from "@wordpress/i18n";
import { cssId } from '../utils/cssSafe';
const ModernFAQSection = lazy(() =>
  import("./Components/Common/ModernFAQSection")
);

document.addEventListener('DOMContentLoaded', () => {
	const blockNameEls = document.querySelectorAll(
    ".wp-block-scmfaqs-modern-faq-section"
  );
	blockNameEls.forEach(blockNameEl => {
		const attributes = JSON.parse(blockNameEl.dataset.attributes);

		createRoot(blockNameEl).render(
      <>
        <Style attributes={attributes} id={cssId(blockNameEl.id)} />

        <Suspense fallback={<p>{__("Loading FAQs…", "section-collection")}</p>}>
          <ModernFAQSection {...{ attributes }} />
        </Suspense>
      </>
    );

		blockNameEl?.removeAttribute('data-attributes');
	});
});