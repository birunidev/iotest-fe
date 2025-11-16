import Layout from "@/components/layout";
import { SearchSection } from "@/components/search-section";
import { GetStaticProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";

export default function SearchPage() {
  return (
    <Layout>
      <SearchSection />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async (context) => {
  const locale = getLocale(context);
  const messages = await getMessages(locale);

  return {
    props: {
      messages,
      locale,
    },
  };
};
