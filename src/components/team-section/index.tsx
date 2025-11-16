"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import {
  teamMembers,
  TEAM_SECTION_TITLE,
  TEAM_SECTION_DESCRIPTION,
} from "./constants";
import TeamHeader from "./TeamHeader";
import TeamMemberCard from "./TeamMemberCard";
import TeamNavigation from "./TeamNavigation";

export const TeamSection = () => {
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );

  const handleSwiper = (swiper: SwiperType) => {
    setControlledSwiper(swiper);
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-12 bg-gray-100">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <TeamHeader
          title={TEAM_SECTION_TITLE}
          description={TEAM_SECTION_DESCRIPTION}
        />

        {/* Team Members Carousel */}
        <div className="relative px-8 lg:px-12">
          <Swiper
            modules={[Navigation]}
            onSwiper={handleSwiper}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
              },
            }}
            className="pb-4"
          >
            {teamMembers.map((member) => (
              <SwiperSlide key={member.id}>
                <TeamMemberCard member={member} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          {controlledSwiper && (
            <TeamNavigation
              onPrev={() => controlledSwiper.slidePrev()}
              onNext={() => controlledSwiper.slideNext()}
            />
          )}
        </div>
      </div>
    </section>
  );
};
