import { slides } from "@/components/home-banner/constants";
import Layout from "@/components/layout";
import StaticBanner from "@/components/search-section/StaticBanner";
import ServicesContent from "@/components/services-content";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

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
            text: "Law Firm is one of the leading legal offices that offer exceptional advisory services for both individuals and companies. Our mission is to provide comprehensive and specialized legal support to meet our clients' needs and offer the best legal solutions in various cases and legal fields, we provide our legal consultations services as a follow:",
            type: "text",
          },
        ],
      },
    ],
  },
  {
    __component: "content.content-section",
    id: 3,
    section_title: "General Legal Consultations",
    content: [
      {
        type: "paragraph",
        children: [
          {
            text: "At Law Firm, we provide comprehensive legal consultations covering all legal aspects that our clients may encounter in their daily lives or business activities. Our goal is to offer accurate legal advice based on a deep understanding of local and international laws.",
            type: "text",
          },
        ],
      },
    ],
  },
  {
    __component: "content.content-section",
    id: 4,
    section_title: "Corporate Legal Consultations",
    content: [
      {
        type: "paragraph",
        children: [
          {
            text: "We at the Law Firm understand the importance of legal consultations for companies in building and enhancing their businesses.",
            type: "text",
          },
        ],
      },
      {
        type: "subheading",
        children: [
          {
            text: "Our advisory services about:",
            type: "text",
          },
        ],
      },
      {
        type: "list",
        items: [
          "Establishing and registering companies.",
          "All kinds of contracts and agreements.",
          "Commercial disputes.",
          "Compliance with local and international laws and regulations.",
        ],
      },
    ],
  },
];

export default function ServicePage() {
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
          <Link href="/" className="flex items-center gap-2 text-[#4B2615]">
            <ChevronLeft />
            Back
          </Link>
          <div className="flex flex-col gap-6">
            <h1 className="text-2xl xl:text-3xl font-medium">
              Legal Consultation Services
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
