import Layout from "@/components/layout";
import HomeBanner from "@/components/home-banner";
import { TeamSection } from "@/components/team-section";
import { ClientSection } from "@/components/client-section";
import { GetStaticProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";

export default function Home() {
  return (
    <Layout>
      <HomeBanner />
      <TeamSection />
      <ClientSection />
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
