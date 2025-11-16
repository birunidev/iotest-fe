import Layout from "@/components/layout";
import { SearchSection } from "@/components/search-section";
import { GetServerSideProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";

interface SearchPageProps {
  initialQuery?: string;
  initialPage?: number;
  limit?: number;
}

export default function SearchPage({
  initialQuery,
  initialPage,
  limit,
}: SearchPageProps) {
  return (
    <Layout>
      <SearchSection
        initialQuery={initialQuery}
        initialPage={initialPage}
        limit={limit}
      />
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const locale = getLocale(context);
  const messages = await getMessages(locale);
  const initialQuery = (context.query.q as string) || "";
  const initialPage = parseInt((context.query.page as string) || "1", 10);
  const limit = 3;

  return {
    props: {
      messages,
      locale,
      initialQuery,
      initialPage,
      limit,
    },
  };
};
