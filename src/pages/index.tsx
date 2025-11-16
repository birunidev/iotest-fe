import Layout from "@/components/layout";
import HomeBanner from "@/components/home-banner";
import { TeamSection } from "@/components/team-section";
import { ClientSection } from "@/components/client-section";

export default function Home() {
  return (
    <Layout>
      <HomeBanner />
      <TeamSection />
      <ClientSection />
    </Layout>
  );
}
