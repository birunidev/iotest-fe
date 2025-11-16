"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

import { ClientsResponse } from "@/api/types";
import { StrapiRichTextNode } from "@/api/types/client";
import { Testimonial } from "./types";
import { getImageUrl } from "@/utils/image";
import ClientHeader from "./ClientHeader";
import ClientTestimonialCard from "./ClientTestimonialCard";
import ClientNavigation from "./ClientNavigation";

interface ClientSectionProps {
  clients: ClientsResponse;
}

/**
 * Extract plain text from Strapi rich text structure
 */
const extractTextFromRichText = (richText: StrapiRichTextNode[]): string => {
  return richText
    .map((node) => {
      if (node.children && Array.isArray(node.children)) {
        return node.children
          .filter((child) => child.type === "text" && child.text)
          .map((child) => child.text)
          .join(" ");
      }
      return "";
    })
    .filter((text) => text.length > 0)
    .join(" ");
};

export const ClientSection = ({ clients }: ClientSectionProps) => {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const [controlledSwiper, setControlledSwiper] = useState<SwiperType | null>(
    null
  );

  const clientTestimonials: Testimonial[] = clients.data.map((client) => ({
    id: client.id,
    name: client.name,
    title: client.bio,
    quote: extractTextFromRichText(client.description),
    image: getImageUrl(client.picture.url),
  }));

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
          <ClientHeader
            title={t("clients.title")}
            description={t("clients.description")}
          />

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

            <ClientNavigation
              onPrev={() => controlledSwiper?.slidePrev()}
              onNext={() => controlledSwiper?.slideNext()}
            />
          </div>
        </div>
      </section>
      <div className="h-[30px] bg-white"></div>
    </>
  );
};
