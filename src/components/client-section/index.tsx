"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import { getTestimonials } from "./constants";
import ClientHeader from "./ClientHeader";
import ClientTestimonialCard from "./ClientTestimonialCard";
import ClientNavigation from "./ClientNavigation";

export const ClientSection = () => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );
  const clientTestimonials = getTestimonials((key: string) => t(key));
  
  // Reset swiper when locale changes
  useEffect(() => {
    setControlledSwiper(null);
  }, [router.locale, locale]);

  const handleSwiper = (swiper: SwiperType) => {
    setControlledSwiper(swiper);
  };

  return (
    <>
      <section
        className="py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-12"
        style={{ backgroundColor: "#4B2615" }}
      >
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <ClientHeader
            title={t("clients.title")}
            description={t("clients.description")}
          />

          {/* Testimonials Carousel */}
          <div className="relative">
            <Swiper
              key={`client-swiper-${locale || router.locale}`}
              modules={[Navigation]}
              onSwiper={handleSwiper}
              spaceBetween={30}
              slidesPerView={1}
              className="pb-4"
            >
              {clientTestimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <ClientTestimonialCard testimonial={testimonial} />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Navigation Buttons */}
            {controlledSwiper && (
              <ClientNavigation
                onPrev={() => controlledSwiper.slidePrev()}
                onNext={() => controlledSwiper.slideNext()}
              />
            )}
          </div>
        </div>
      </section>
      <div className="h-[30px] bg-white"></div>
    </>
  );
};
