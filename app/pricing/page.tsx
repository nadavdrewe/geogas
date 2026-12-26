import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";
import PricingListing from "@/components/containers/pricing/PricingListing";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/pricing";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.pricing;

  return buildPageMetadata({
    ...sectionMetadata("pricing", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default function Page() {
  return (
    <StandardPage
      path={path}
      pose="geo_normal"
      scene="prices"
      crumb="Pricing"
      title="Prices &"
      accent="call-out rates"
      text="Look up the hourly rate for your visit or find a price for servicing, inspections and installations."
    >
      <PricingListing />
    </StandardPage>
  );
}
