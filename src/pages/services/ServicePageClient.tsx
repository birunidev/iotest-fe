"use client";

import { slides } from "@/components/home-banner/constants";
import Layout from "@/components/layout";
import StaticBanner from "@/components/search-section/StaticBanner";
import ServicesContent from "@/components/services-content";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ServicePageClient() {
  const t = useTranslations();

  // Sample content data matching the structure provided
  const sampleContent = [
    {
      __component: "content.basic-content",
      id: 5,
      content: [
        {
          type: "paragraph",
          children: [
            {
              text: t("services.intro"),
              type: "text",
            },
          ],
        },
      ],
    },
    {
      __component: "content.content-section",
      id: 3,
      section_title: t("services.generalConsultations"),
      content: [
        {
          type: "paragraph",
          children: [
            {
              text: t("services.generalDescription"),
              type: "text",
            },
          ],
        },
      ],
    },
    {
      __component: "content.content-section",
      id: 4,
      section_title: t("services.corporateConsultations"),
      content: [
        {
          type: "paragraph",
          children: [
            {
              text: t("services.corporateDescription"),
              type: "text",
            },
          ],
        },
        {
          type: "subheading",
          children: [
            {
              text: t("services.advisoryServices"),
              type: "text",
            },
          ],
        },
        {
          type: "list",
          items: [
            t("services.establishingCompanies"),
            t("services.contractsAgreements"),
            t("services.commercialDisputes"),
            t("services.compliance"),
          ],
        },
      ],
    },
  ];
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
            className="flex items-center gap-2 text-[#4B2615] rtl:flex-row-reverse"
          >
            <ChevronLeft />
            {t("common.back")}
          </Link>
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl xl:text-3xl font-medium">
              {t("services.legalConsultation")}
            </h1>
            <div>
              <ServicesContent content={sampleContent} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
