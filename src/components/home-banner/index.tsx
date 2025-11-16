"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { getSlides } from "./constants";
import BannerSlide from "./BannerSlide";
import BannerNavigation from "./BannerNavigation";
import { HomeBannersResponse } from "@/api/types";

export default function HomeBanner({
  homeBanners,
}: {
  homeBanners: HomeBannersResponse;
}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const bannerSlides = homeBanners.data;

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
        key={`banner-swiper-${locale || router.locale}`}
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
        {bannerSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <BannerSlide
              slide={{
                id: slide.id,
                title: slide.home_banner_title,
                description: slide.home_banner_subtitle,
                image: slide.home_banner_image.url,
                backgroundImage: slide.home_banner_background.url,
                readMoreLink: slide.read_more_button.read_more_button_link,
                readMoreLinkType:
                  slide.read_more_button.read_more_button_link_type,
                readMoreLinkTitle:
                  slide.read_more_button.read_more_button_title,
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute start-12 md:top-1/2 md:translate-y-[-50%] z-30 flex flex-col gap-24 justify-center">
        <BannerNavigation onClick={() => controlledSwiper?.slidePrev()} />
        <div className="flex flex-col gap-2 justify-center hidden md:flex">
          {bannerSlides.map((_, index) => (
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
