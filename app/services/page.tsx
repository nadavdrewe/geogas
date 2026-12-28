import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import { StoryRow } from "@/components/comics/Connections";
import { ServiceGrid, SafetyNotice } from "@/components/site/Services";
import Link from "@/components/site/SiteLink";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/services";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.services;

  return buildPageMetadata({
    ...sectionMetadata("services", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default function Page() {
  return (
    <StandardPage
      path={path}
      pose="james_hero"
      scene="workshop"
      crumb="Services"
      title="Heating, gas"
      accent="& plumbing"
      text="Book a visit, arrange a landlord check or compare home cover."
    >
      <ServiceGrid full />
      <SafetyNotice />
      <section className="gg-wrap gg-section gg-pair" id="service-support">
        <div>
          <h2>Service or cover?</h2>
          <p>
            Book a one-off visit or compare ongoing support. Check the plan
            limits before you choose.
          </p>
          <Link className="gg-text" href="/contracts#contract-plans">
            Compare plans →
          </Link>
        </div>
        <div className="gg-area">
          <Link href="/gas-safety-certificate">Gas safety certificates →</Link>
          <Link href="/gas-engineer-london#home-pricing">
            London gas repair costs →
          </Link>
          <Link href="/pricing#callout-rates">Hourly prices →</Link>
          <Link href="/contracts#contract-exclusions">
            Annual service checklist →
          </Link>
          <Link id="service-limits" href="/contracts#contract-terms">
            Terms and limits →
          </Link>
        </div>
      </section>
      <StoryRow selection="services" />
    </StandardPage>
  );
}
