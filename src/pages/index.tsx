import Layout from "@/components/layout";
import HomeBanner from "@/components/home-banner";
import { TeamSection } from "@/components/team-section";
import { ClientSection } from "@/components/client-section";
import { GetStaticProps } from "next";
import { getMessages, getLocale } from "@/lib/i18n";
import strapiClient from "@/api/strapi";
import {
  HomeBannersResponse,
  TeamMembersResponse,
  ClientsResponse,
} from "@/api/types";

export default function Home({
  homeBanners,
  teamMembers,
  clients,
}: {
  homeBanners: HomeBannersResponse;
  teamMembers: TeamMembersResponse;
  clients: ClientsResponse;
}) {
  return (
    <Layout>
      <HomeBanner homeBanners={homeBanners} />
      <TeamSection teamMembers={teamMembers} />
      <ClientSection clients={clients} />
    </Layout>
  );
}

export const getStaticProps: GetStaticProps = async (context) => {
  const locale = getLocale(context);
  const messages = await getMessages(locale);

  const homeBanners = (await strapiClient.collection("home-banners").find({
    filters: {
      locale: {
        $eq: locale,
      },
    },
    populate: "*",
  })) as HomeBannersResponse;

  const teamMembers = (await strapiClient.collection("teams").find({
    filters: {
      locale: {
        $eq: locale,
      },
    },
    populate: "*",
  })) as TeamMembersResponse;

  const clients = (await strapiClient.collection("clients").find({
    filters: {
      locale: {
        $eq: locale,
      },
    },
    populate: "*",
  })) as ClientsResponse;

  return {
    props: {
      messages,
      locale,
      homeBanners,
      teamMembers,
      clients,
    },
  };
};
