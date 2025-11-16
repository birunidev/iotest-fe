import { GetServerSideProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";
import ServicePageClient from "./ServicePageClient";

export default function ServicePage() {
  return <ServicePageClient />;
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const locale = getLocale(context);
  const messages = await getMessages(locale);

  return {
    props: {
      messages,
      locale,
      slug: context.params?.slug || null,
    },
  };
};
