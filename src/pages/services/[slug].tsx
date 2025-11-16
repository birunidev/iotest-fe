import { GetServerSideProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";
import strapiClient from "@/api/strapi";
import { ServiceItem, ServicesResponse } from "@/api/types";
import ServicePageClient from "./ServicePageClient";

interface ServicePageProps {
  service: ServiceItem | null;
}

export default function ServicePage({ service }: ServicePageProps) {
  return <ServicePageClient service={service} />;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const locale = getLocale(context);
  const messages = await getMessages(locale);
  const slug = context.params?.slug as string;

  if (!slug) {
    return {
      notFound: true,
    };
  }

  try {
    const response = (await strapiClient.collection("services").find({
      filters: {
        slug: {
          $eq: slug,
        },
        locale: {
          $eq: locale,
        },
      },
      populate: {
        content: {
          on: {
            "content.basic-content": {
              populate: "*",
            },
            "content.content-section": {
              populate: {
                repeatable_content: {
                  populate: "*",
                },
              },
            },
          },
        },
      },
    })) as ServicesResponse;

    const service = response.data?.[0] || null;

    if (!service) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        messages,
        locale,
        service,
      },
    };
  } catch (error) {
    console.error("Error fetching service:", error);
    return {
      notFound: true,
    };
  }
};
