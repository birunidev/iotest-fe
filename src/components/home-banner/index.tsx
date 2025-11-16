"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { slides } from "./constants";
import BannerSlide from "./BannerSlide";
import BannerNavigation from "./BannerNavigation";

export default function HomeBanner() {
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSwiper = (swiper: SwiperType) => {
    setControlledSwiper(swiper);
    setActiveIndex(swiper.realIndex);
  };

  const handleSlideChange = (swiper: SwiperType) => {
    if (swiper.realIndex !== undefined && swiper.realIndex !== null) {
      setActiveIndex(swiper.realIndex);
    }
  };

  return (
    <div className="relative w-full h-[650px] md:h-[700px] lg:h-[800px]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        onSwiper={handleSwiper}
        onSlideChange={handleSlideChange}
        navigation={{
          prevEl: ".banner-nav-prev",
          nextEl: null,
        }}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="h-full relative z-10"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <BannerSlide slide={slide} />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute left-12 md:top-1/2 md:translate-y-[-50%] z-30 flex flex-col gap-24 justify-center">
        <BannerNavigation onClick={() => controlledSwiper?.slidePrev()} />
        <div className="flex flex-col gap-2 justify-center hidden md:flex">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full self-center ${
                index === activeIndex
                  ? "opacity-100 bg-white"
                  : "opacity-50 border border-white"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
