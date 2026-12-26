import Reviews from "@/components/site/Reviews";
import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";
import ContractsContent from "@/components/containers/contracts/ContractsContent";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/contracts";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.contracts;

  return buildPageMetadata({
    ...sectionMetadata("contracts", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default function Page() {
  return (
    <StandardPage
      path={path}
      pose="sophia_normal"
      scene="home"
      crumb="Home cover"
      title="Home cover"
      accent="plans"
      text="Compare monthly heating and plumbing cover, annual servicing, claim limits and exclusions."
      job="contracts"
    >
      <ContractsContent />
      <Reviews id="contract-reviews" />
    </StandardPage>
  );
}
