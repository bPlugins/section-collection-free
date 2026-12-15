// Block-name -> icon map for the dashboard "Blocks" page.
//
// Each entry re-exports the SAME icon the block registers with in the editor,
// imported straight from that block's own utils/icons.js. These modules are
// pure inline SVG with no imports of their own, so pulling them all in costs
// only the markup — no block code, and no registration side effects (we import
// the icon module, never the block's index.js, which would register the block).
//
// Regenerate with scratchpad/gen-icons.js after adding a section.

import { blockIcon as i_about_us } from '../../../about-us/utils/icons';
import { blockIcon as i_call_to_actions } from '../../../call-to-actions/utils/icons';
import { blockIcon as i_faq } from '../../../faq/utils/icons';
import { blockIcon as i_info_list_block } from '../../../info-list-block/utils/icons';
import { blockIcon as i_team_section } from '../../../team-section/utils/icons';
import { blockIcon as i_testimonial_block } from '../../../testimonial_block/utils/icons';
import { blockIcon as i_ticker } from '../../../ticker/utils/icons';
import { blockIcon as i_timeline_block } from '../../../timeline_block/utils/icons';
import { blockIcon as i_pricing_table_section } from '../../../pricing-table-section/utils/icons';
import { blockIcon as i_announcement_bar_section } from '../../../announcement-bar-section/utils/icons';
import { blockIcon as i_awards_recognition_section } from '../../../awards-recognition-section/utils/icons';
import { blockIcon as i_brand_sponsor_section } from '../../../brand-sponsor-section/utils/icons';
import { blockIcon as i_carousel_testimonial_section } from '../../../carousel-testimonial-section/utils/icons';
import { blockIcon as i_chart_section } from '../../../chart-section/utils/icons';
import { blockIcon as i_counter_section } from '../../../counter-section/utils/icons';
import { blockIcon as i_pro_drag_sort_challenge_section } from '../../../utils/proBlockIcons/drag-sort-challenge-section';
import { blockIcon as i_pro_expanding_panels_showcase_section } from '../../../utils/proBlockIcons/expanding-panels-showcase-section';
import { blockIcon as i_fancy_image_box_section } from '../../../fancy-image-box-section/utils/icons';
import { blockIcon as i_filterable_showcase_section } from '../../../filterable-showcase-section/utils/icons';
import { blockIcon as i_floating_cta_section } from '../../../floating-cta-section/utils/icons';
import { blockIcon as i_floating_image_section } from '../../../floating-image-section/utils/icons';
import { blockIcon as i_food_menu_section } from '../../../food-menu-section/utils/icons';
import { blockIcon as i_footer_section } from '../../../footer-section/utils/icons';
import { blockIcon as i_header_section } from '../../../header-section/utils/icons';
import { blockIcon as i_newsletter_section } from '../../../newsletter-section/utils/icons';
import { blockIcon as i_contact_form_section } from '../../../contact-form-section/utils/icons';
import { blockIcon as i_inner_page_banner_section } from '../../../inner-page-banner-section/utils/icons';
import { blockIcon as i_latest_posts_section } from '../../../latest-posts-section/utils/icons';
import { blockIcon as i_gallery_section } from '../../../gallery-section/utils/icons';
import { blockIcon as i_review_summary_section } from '../../../review-summary-section/utils/icons';
import { blockIcon as i_comparison_table_section } from '../../../comparison-table-section/utils/icons';
import { blockIcon as i_product_grid_section } from '../../../product-grid-section/utils/icons';
import { blockIcon as i_donation_campaign_section } from '../../../donation-campaign-section/utils/icons';
import { blockIcon as i_pro_horizontal_scroll_story_section } from '../../../utils/proBlockIcons/horizontal-scroll-story-section';
import { blockIcon as i_how_it_works_section } from '../../../how-it-works-section/utils/icons';
import { blockIcon as i_image_comparison_section } from '../../../image-comparison-section/utils/icons';
import { blockIcon as i_pro_image_hotspots_section } from '../../../utils/proBlockIcons/image-hotspots-section';
import { blockIcon as i_pro_journey_roadmap_path_section } from '../../../utils/proBlockIcons/journey-roadmap-path-section';
import { blockIcon as i_lead_quiz_section } from '../../../lead-quiz-section/utils/icons';
import { blockIcon as i_map_section } from '../../../map-section/utils/icons';
import { blockIcon as i_masonry_image_carousel } from '../../../masonry-image-carousel/utils/icons';
import { blockIcon as i_mission_and_vision_section } from '../../../mission-and-vision-section/utils/icons';
import { blockIcon as i_pro_morphing_persona_showcase_section } from '../../../utils/proBlockIcons/morphing-persona-showcase-section';
import { blockIcon as i_multi_tab_timeline_section } from '../../../multi-tab-timeline-section/utils/icons';
import { blockIcon as i_open_positions_section } from '../../../open-positions-section/utils/icons';
import { blockIcon as i_orbiting_team_section } from '../../../orbiting-team-section/utils/icons';
import { blockIcon as i_pro_page_flip_lookbook_section } from '../../../utils/proBlockIcons/page-flip-lookbook-section';
import { blockIcon as i_press_mentions_section } from '../../../press-mentions-section/utils/icons';
import { blockIcon as i_pricing_toggle_section } from '../../../pricing-toggle-section/utils/icons';
import { blockIcon as i_progress_section } from '../../../progress-section/utils/icons';
import { blockIcon as i_project_portfolio_section } from '../../../project-portfolio-section/utils/icons';
import { blockIcon as i_recommendation_section } from '../../../recommendation-section/utils/icons';
import { blockIcon as i_resource_download_section } from '../../../resource-download-section/utils/icons';
import { blockIcon as i_roi_calculator_section } from '../../../roi-calculator-section/utils/icons';
import { blockIcon as i_schedule_section } from '../../../schedule-section/utils/icons';
import { blockIcon as i_hero_section } from '../../../hero-section/utils/icons';
import { blockIcon as i_service_section } from '../../../service-section/utils/icons';
import { blockIcon as i_slider_section } from '../../../slider-section/utils/icons';
import { blockIcon as i_snippet_copy_section } from '../../../snippet-copy-section/utils/icons';
import { blockIcon as i_social_proof_wall_section } from '../../../social-proof-wall-section/utils/icons';
import { blockIcon as i_pro_spin_to_win_wheel_section } from '../../../utils/proBlockIcons/spin-to-win-wheel-section';
import { blockIcon as i_pro_split_flap_board_section } from '../../../utils/proBlockIcons/split-flap-board-section';
import { blockIcon as i_pro_spotlight_feature_cards_section } from '../../../utils/proBlockIcons/spotlight-feature-cards-section';
import { blockIcon as i_pro_sticky_feature_steps_section } from '../../../utils/proBlockIcons/sticky-feature-steps-section';
import { blockIcon as i_pro_zoom_explorer_section } from '../../../utils/proBlockIcons/zoom-explorer-section';
import { blockIcon as i_pro_hover_reveal_index_section } from '../../../utils/proBlockIcons/hover-reveal-index-section';
import { blockIcon as i_pro_stacking_cards_section } from '../../../utils/proBlockIcons/stacking-cards-section';
import { blockIcon as i_pro_kinetic_text_manifesto_section } from '../../../utils/proBlockIcons/kinetic-text-manifesto-section';
import { blockIcon as i_storytelling_section } from '../../../storytelling-section/utils/icons';
import { blockIcon as i_tabbed_feature_showcase_section } from '../../../tabbed-feature-showcase-section/utils/icons';
import { blockIcon as i_video_showcase_section } from '../../../video-showcase-section/utils/icons';
import { blockIcon as i_feature_details } from '../../../feature-details/utils/icons';
import { blockIcon as i_feature_overview_section } from '../../../feature-overview-section/utils/icons';
import { blockIcon as i_info_grid } from '../../../info-grid/utils/icons';
import { blockIcon as i_flip_box_section } from '../../../flip-box-section/utils/icons';
import { blockIcon as i_modern_faq_section } from '../../../modern-faq-section/utils/icons';
import { blockIcon as i_money_back_guarantee_card } from '../../../money-back-guarantee-card/utils/icons';
import {
	videoSliderIcon,
	videoShowcaseWallIcon,
	videoScrollytellingShowcaseIcon,
	videoTimelineGalleryIcon,
} from '../../../Components/Common/utils/icons';

const blockIcons = {
	'b-blocks/about-us': i_about_us,
	'b-blocks/call-to-actions': i_call_to_actions,
	'b-blocks/faq-blocks': i_faq,
	'b-blocks/info-list': i_info_list_block,
	'b-blocks/team-section': i_team_section,
	'b-blocks/testimonials-pro': i_testimonial_block,
	'b-blocks/ticker-plugins': i_ticker,
	'b-blocks/timeline-wpblock': i_timeline_block,
	'bpptst/pricing-table-section': i_pricing_table_section,
	'bpsc/announcement-bar-section': i_announcement_bar_section,
	'bpsc/awards-recognition-section': i_awards_recognition_section,
	'bpsc/brand-sponsor-section': i_brand_sponsor_section,
	'bpsc/carousel-testimonial-section': i_carousel_testimonial_section,
	'bpsc/chart-section': i_chart_section,
	'bpsc/counter-section': i_counter_section,
	'bpsc/drag-sort-challenge-section': i_pro_drag_sort_challenge_section,
	'bpsc/expanding-panels-showcase-section': i_pro_expanding_panels_showcase_section,
	'bpsc/fancy-image-box-section': i_fancy_image_box_section,
	'bpsc/filterable-showcase-section': i_filterable_showcase_section,
	'bpsc/floating-cta-section': i_floating_cta_section,
	'bpsc/floating-image-section': i_floating_image_section,
	'bpsc/food-menu-section': i_food_menu_section,
	'bpsc/footer-section': i_footer_section,
	'bpsc/header-section': i_header_section,
	'bpsc/newsletter-section': i_newsletter_section,
	'bpsc/contact-form-section': i_contact_form_section,
	'bpsc/inner-page-banner-section': i_inner_page_banner_section,
	'bpsc/latest-posts-section': i_latest_posts_section,
	'bpsc/gallery-section': i_gallery_section,
	'bpsc/review-summary-section': i_review_summary_section,
	'bpsc/comparison-table-section': i_comparison_table_section,
	'bpsc/product-grid-section': i_product_grid_section,
	'bpsc/donation-campaign-section': i_donation_campaign_section,
	'bpsc/horizontal-scroll-story-section': i_pro_horizontal_scroll_story_section,
	'bpsc/how-it-works-section': i_how_it_works_section,
	'bpsc/image-comparison-section': i_image_comparison_section,
	'bpsc/image-hotspots-section': i_pro_image_hotspots_section,
	'bpsc/journey-roadmap-path-section': i_pro_journey_roadmap_path_section,
	'bpsc/lead-quiz-section': i_lead_quiz_section,
	'bpsc/map-section': i_map_section,
	'bpsc/masonry-image-carousel': i_masonry_image_carousel,
	'bpsc/mission-and-vision-section': i_mission_and_vision_section,
	'bpsc/morphing-persona-showcase-section': i_pro_morphing_persona_showcase_section,
	'bpsc/multi-tab-timeline-section': i_multi_tab_timeline_section,
	'bpsc/open-positions-section': i_open_positions_section,
	'bpsc/orbiting-team-section': i_orbiting_team_section,
	'bpsc/page-flip-lookbook-section': i_pro_page_flip_lookbook_section,
	'bpsc/press-mentions-section': i_press_mentions_section,
	'bpsc/pricing-toggle-section': i_pricing_toggle_section,
	'bpsc/progress-section': i_progress_section,
	'bpsc/project-portfolio-section': i_project_portfolio_section,
	'bpsc/recommendation-section': i_recommendation_section,
	'bpsc/resource-download-section': i_resource_download_section,
	'bpsc/roi-calculator-section': i_roi_calculator_section,
	'bpsc/schedule-section': i_schedule_section,
	'bpsc/section-collection': i_hero_section,
	'bpsc/service-section': i_service_section,
	'bpsc/slider-section': i_slider_section,
	'bpsc/snippet-copy-section': i_snippet_copy_section,
	'bpsc/social-proof-wall-section': i_social_proof_wall_section,
	'bpsc/spin-to-win-wheel-section': i_pro_spin_to_win_wheel_section,
	'bpsc/split-flap-board-section': i_pro_split_flap_board_section,
	'bpsc/spotlight-feature-cards-section': i_pro_spotlight_feature_cards_section,
	'bpsc/sticky-feature-steps-section': i_pro_sticky_feature_steps_section,
	'bpsc/storytelling-section': i_storytelling_section,
	'bpsc/tabbed-feature-showcase-section': i_tabbed_feature_showcase_section,
	'bpsc/video-showcase-section': i_video_showcase_section,
	'bpsc/zoom-explorer-section': i_pro_zoom_explorer_section,
	'bpsc/hover-reveal-index-section': i_pro_hover_reveal_index_section,
	'bpsc/stacking-cards-section': i_pro_stacking_cards_section,
	'bpsc/kinetic-text-manifesto-section': i_pro_kinetic_text_manifesto_section,
	'feature-details/feature-details': i_feature_details,
	'feature-overview/feature-overview-section': i_feature_overview_section,
	'info-grid/info-grid': i_info_grid,
	'scfbs/flip-box-section': i_flip_box_section,
	'scmfaqs/modern-faq-section': i_modern_faq_section,
	'scmfaqs/money-back-guarantee-card': i_money_back_guarantee_card,
	'bpsc/video-slider-section': videoSliderIcon,
	'bpsc/video-showcase-wall-section': videoShowcaseWallIcon,
	'bpsc/video-scrollytelling-showcase-section': videoScrollytellingShowcaseIcon,
	'bpsc/video-timeline-gallery-section': videoTimelineGalleryIcon,
};

export default blockIcons;
