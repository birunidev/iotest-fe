"use client";

import { ServiceItem } from "@/api/types";
import { slides } from "@/components/home-banner/constants";
import Layout from "@/components/layout";
import StaticBanner from "@/components/search-section/StaticBanner";
import ServicesContent from "@/components/services-content";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/router";

interface ServicePageClientProps {
  service: ServiceItem | null;
}

export default function ServicePageClient({ service }: ServicePageClientProps) {
  const t = useTranslations();
  const router = useRouter();

  if (!service) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-medium mb-4">{t("common.notFound")}</h1>
          <Link
            href="/"
            className="flex items-center gap-2 text-[#4B2615] justify-center rtl:flex-row-reverse"
          >
            <ChevronLeft />
            {t("common.back")}
          </Link>
        </div>
      </Layout>
    );
  }

  const backgroundImage =
    slides[0]?.backgroundImage || "/home-banner/home-banner-bg.jpg";

  return (
    <Layout>
      <StaticBanner backgroundImage={backgroundImage} />
      <section
        className="py-12 px-4 md:px-8 lg:px-12"
        style={{
          backgroundImage: `
            url(/service-bg.png)
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto max-w-4xl flex flex-col gap-6">
          <Link
            href="/"
            locale={router.locale}
            className="flex items-center gap-2 text-[#4B2615] rtl:flex-row-reverse"
          >
            <ChevronLeft />
            {t("common.back")}
          </Link>
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl xl:text-3xl font-medium">
              {service.title}
            </h1>
            <div>
              <ServicesContent content={service.content} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
