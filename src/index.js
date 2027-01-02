// Resolves bundled-picture tokens (bpsc-asset:) in block defaults; must run before any block registers.
import './utils/assets';
// Scopes the shared bpl-tools helper classes to this plugin's own inspector (see the file).
import './utils/inspectorMarker';
import "./editor.scss";
// Shared bpl-tools inspector styles (.bPlTabPanel / .bPlPanelBody, etc.).
// Imported explicitly in the entry so it's never tree-shaken — the Components
// barrel that normally pulls it is marked side-effect-free for JS tree-shaking,
// which otherwise drops this side-effect CSS import.
import "../../bpl-tools/Components/style.scss";
import "./utils/_old-helpers.scss";
import './testimonial_block';
import './timeline_block';
import './ticker'
import './about-us'
import './team-section'
import './faq'
import './call-to-actions'
import './info-list-block'
import './hero-section'
import './pricing-table-section'
import './feature-details'
import './info-grid'
import './feature-overview-section'
import './modern-faq-section'
import './money-back-guarantee-card'
import './flip-box-section'
import './service-section'
import './counter-section'
import './fancy-image-box-section'
import './floating-image-section'
import './brand-sponsor-section'
import './slider-section'
import './mission-and-vision-section'
import './masonry-image-carousel'
import './multi-tab-timeline-section'
import './image-comparison-section'
import './video-showcase-section'
import './chart-section'
import './progress-section'
import './storytelling-section'
import './recommendation-section'
import './filterable-showcase-section'
import './carousel-testimonial-section'
import './resource-download-section'
import './snippet-copy-section'
import './floating-cta-section'
import './orbiting-team-section'
import './map-section'
import './schedule-section'
import './how-it-works-section'
import './open-positions-section'
import './pricing-toggle-section'
import './social-proof-wall-section'
import './awards-recognition-section'
import './tabbed-feature-showcase-section'
import './food-menu-section'
import './roi-calculator-section'
import './press-mentions-section'
import './project-portfolio-section'
// Lead Quiz is a FREE section but builds as its OWN self-contained entry
// (build/lead-quiz-section/index.js, registered via the $blocks array in
// section-collection.php) so its heavy quiz-engine code is NOT bundled into
// this shared editor bundle that every page loads. Intentionally not imported here.
import './announcement-bar-section'
import './footer-section'
import './header-section'
import './newsletter-section'
import './contact-form-section'
import './inner-page-banner-section'
import './latest-posts-section'
import './gallery-section'
import './review-summary-section'
import './comparison-table-section'
import './product-grid-section'
import './donation-campaign-section'

wp.domReady(() => {
    const categories = wp.blocks.getCategories().map((category) => {
      if (category.slug === 'section-collection') {
        return {
          ...category,
          icon: (
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="0.75em" width="0.75em" xmlns="http://www.w3.org/2000/svg">
              <path fill="none" stroke="#000" strokeWidth="2" d="M5,18 L8,18 L8,6 L5,6 L5,18 Z M12,2 L12,22 L12,2 Z M1,22 L23,22 L23,2 L1,2 L1,22 Z"></path>
            </svg>
          ),
        };
      }
      return category;
    });
  
    wp.blocks.setCategories(categories);
  });

// Hide blocks the user disabled on the dashboard "Blocks" page. Every block in
// this shared editor bundle registers itself unconditionally above, so the
// server-side register_block_type skip alone can't remove a disabled block from
// the editor. window.bpscDisabledBlocks is set in PHP (section-collection.php
// enqueueAssets) — unregister anything listed there.
wp.domReady(() => {
  const disabled = (typeof window !== 'undefined' && window.bpscDisabledBlocks) || [];
  disabled.forEach((name) => {
    if (wp.blocks.getBlockType(name)) {
      wp.blocks.unregisterBlockType(name);
    }
  });
});
  