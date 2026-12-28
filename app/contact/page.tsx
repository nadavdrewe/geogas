import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { buildBusinessSchema } from "@/lib/seo/schema";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import Enquiry from "@/components/site/Enquiry";
import { SafetyNotice } from "@/components/site/Services";
import type { Metadata } from "next";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.contact;

  return buildPageMetadata({
    ...sectionMetadata("contact", pageContent),
    path: "/contact",
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default async function ContactPage() {
  const company = buildSeoCompanyInfo(await getSiteContent());
  return (
    <>
      <HeaderTwo />
      <main className="gg-site" id="request">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "ContactPage",
              url: company.siteUrl + "/contact",
              name: "Contact " + company.name,
              mainEntity: { "@id": company.siteUrl + "/#business" },
            },
          ]}
        />
        {/* Keep the emergency number in view when following a booking link. */}
        <SafetyNotice />
        <Enquiry />
      </main>
      <FooterTwo />
    </>
  );
}
