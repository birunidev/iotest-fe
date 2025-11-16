"use client";

import { useTranslations } from "next-intl";

interface BannerContentProps {
  title: string;
  description: string;
}

export default function BannerContent({
  title,
  description,
}: BannerContentProps) {
  const t = useTranslations();

  return (
    <div className="relative z-10 w-full h-full flex flex-col justify-center">
      <h1 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-2 sm:mb-3 md:mb-4">
        {title}
      </h1>
      <p className="text-white text-xs sm:text-sm md:text-base lg:text-lg max-w-2xl mb-4 sm:mb-6 md:mb-8 leading-relaxed line-clamp-2 sm:line-clamp-3 md:line-clamp-none">
        {description}
      </p>
      <button className="bg-white text-[#4B2615] px-4 py-2 sm:px-6 sm:py-3 rounded-lg text-sm sm:text-base font-medium hover:bg-opacity-90 transition-colors w-fit mb-4 sm:mb-6 md:mb-8">
        {t("common.readMore")}
      </button>
    </div>
  );
}
