import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/effect-fade";
import "swiper/css/effect-coverflow";
import "swiper/css/effect-flip";
import "swiper/css/effect-cards";
import "swiper/css/effect-creative";

import {
  Autoplay,
  Pagination,
  Navigation,
  EffectFade,
  Keyboard,
  EffectCoverflow,
  EffectFlip,
  EffectCards,
  EffectCreative,
} from "swiper/modules";
import { sanitizeHTML } from "../../../../../bpl-tools/utils/common";
import { safeHref } from '../../../utils/security';

// 2.0.15: every slide heading was an <h1> (a page should have one) — now <h2>; the front end loaded the whole
// block editor for visitors (heavier pages and an error) — the editor passes its own text fields via renderText;
// saved text is sanitised before it is printed; text sits in an inner box with side padding (on phones it ran to
// the screen edge); the fade effect cross-fades (the old slide's text showed through).

const SliderSection = ({ attributes, renderText }) => {
  const {
    slides = [],
    sliderEffect,
    navigationBtn,
    keyboardControl,
    loop,
    autoPlay = {},
    options,
  } = attributes;
  const { status, delay, disableOnInteraction } = autoPlay;
  const autoPlayConfig = status ? { delay, disableOnInteraction } : false;
  return (
    <div className="container">
      <div className="sliderPlugin">
        <Swiper
          key={`${status}-${sliderEffect}-${navigationBtn}-${keyboardControl}-${loop}-${delay}-${disableOnInteraction}`}
          pagination={{
            dynamicBullets: true,
            clickable: true,
          }}
          keyboard={{
            enabled: keyboardControl,
          }}
          simulateTouch={false}
          autoplay={autoPlayConfig}
          effect={`${sliderEffect}`}
          fadeEffect={{ crossFade: true }}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          creativeEffect={{
            prev: {
              shadow: true,
              translate: [0, 0, -400],
            },
            next: {
              translate: ["100%", 0, 0],
            },
          }}
          grabCursor={true}
          navigation={navigationBtn}
          loop={loop}
          modules={[
            Autoplay,
            Pagination,
            Navigation,
            EffectFade,
            Keyboard,
            EffectCoverflow,
            EffectFlip,
            EffectCards,
            EffectCreative,
          ]}
          className="mySwiper"
        >
          {slides.map((slider, index) => (
            <SwiperSlide className={`swiper-slide slide-${index}`} key={index}>
              <div className="slideContent">
                {renderText ? (
                  renderText( slider, index )
                ) : (
                  <>
                    <h2 className="slideHeading" dangerouslySetInnerHTML={{ __html: sanitizeHTML( slider.heading || "" ) }} />
                    <p className="slideText" dangerouslySetInnerHTML={{ __html: sanitizeHTML( slider.content || "" ) }} />
                  </>
                )}
                {slider?.button?.status && (
                  <a
                    href={ safeHref( slider.button?.url ) }
                    target={options?.isNewTab ? "_blank" : undefined}
                    rel={options?.isNewTab ? "noopener noreferrer" : undefined}
                    className="button"
                  >
                    {slider.button?.title}
                  </a>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default SliderSection;
