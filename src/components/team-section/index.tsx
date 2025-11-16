"use client";

import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import { TeamMembersResponse } from "@/api/types";
import { TeamMember } from "./types";
import { getImageUrl } from "@/utils/image";
import TeamHeader from "./TeamHeader";
import TeamMemberCard from "./TeamMemberCard";
import TeamNavigation from "./TeamNavigation";

interface TeamSectionProps {
  teamMembers: TeamMembersResponse;
}

export const TeamSection = ({ teamMembers }: TeamSectionProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );

  const members: TeamMember[] = teamMembers.data.map((member) => ({
    id: member.id,
    name: member.name,
    position: member.position,
    image: getImageUrl(member.profile_picture.url),
    whatsapp: member.whatsapp,
    phone: member.phone,
    email: member.email,
  }));

  useEffect(() => {
    setControlledSwiper(null);
  }, [router.locale, locale]);

  const handleSwiper = (swiper: SwiperType) => {
    setControlledSwiper(swiper);
  };

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 md:px-8 lg:px-12 bg-gray-100">
      <div className="container mx-auto max-w-7xl">
        <TeamHeader
          title={t("team.title")}
          description={t("team.description")}
        />

        <div className="relative px-8 lg:px-12">
          <Swiper
            key={`team-swiper-${locale || router.locale}`}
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
            {members.map((member) => (
              <SwiperSlide key={member.id}>
                <TeamMemberCard member={member} />
              </SwiperSlide>
            ))}
          </Swiper>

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
