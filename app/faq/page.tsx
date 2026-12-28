import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";
import Questions from "@/components/site/Questions";
import Link from "@/components/site/SiteLink";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/faq";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.faq;

  return buildPageMetadata({
    ...sectionMetadata("faq", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default function Page() {
  return (
    <StandardPage
      path={path}
      pose="mia_normal"
      scene="office"
      crumb="FAQs"
      title="Frequently asked"
      accent="questions"
      text="Check what happens during a visit, what your plan covers and when to contact the team."
    >
      <section className="gg-wrap gg-section gg-pair gg-question-layout">
        <div>
          <h2>Planning a visit?</h2>
          <div className="gg-area">
            <Link href="/boiler-repair#repair-cost">
              Estimate a boiler repair →
            </Link>
            <Link href="/emergency-boiler-repair">Urgent boiler repairs →</Link>
            <Link href="/gas-supplier-london">
              Who supplies my gas in London? →
            </Link>
            <Link href="/pricing">Check call-out rates →</Link>
            <Link href="/boiler-service">Book a boiler service →</Link>
            <Link href="/contracts#contract-plans">Compare home cover →</Link>
            <Link href="/contracts#contract-terms">Read the terms →</Link>
          </div>
        </div>
        <Questions />
      </section>
    </StandardPage>
  );
}
