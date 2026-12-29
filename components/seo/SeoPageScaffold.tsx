import { partQuote } from "@/lib/seo/partQuotes";
import { heatingHelp } from "./LondonHeatingHelp";
import { boilerCover } from "./BoilerCover";
import { isRepairPage } from "@/lib/seo/repairPages";
import { StoryRow } from "@/components/comics/Connections";
import { SafetyNotice } from "@/components/site/Services";
import { ReactNode } from "react";
import { SeoCompanyInfo } from "@/lib/seo/company";
import { SeoPage } from "@/lib/seo/types";
import SeoHero from "@/components/seo/SeoHero";
import SeoContactCard from "@/components/seo/SeoContactCard";
import SectionLinks from "@/components/layout/SectionLinks";
import { seoSectionId } from "@/lib/seo/sectionAnchors";

type SummaryItem = {
  label: string;
  value: string;
};

type SeoPageScaffoldProps = {
  company: SeoCompanyInfo;
  page: SeoPage;
  summaryTitle: string;
  summaryItems: SummaryItem[];
  children: ReactNode;
  sidebarExtra?: ReactNode;
};

const SeoPageScaffold = ({
  company,
  page,
  summaryTitle,
  summaryItems,
  children,
  sidebarExtra,
}: SeoPageScaffoldProps) => {
  const certificate =
    page.slug === "gas-safety-certificate" ||
    page.slug === "landlord-gas-safety-certificate";
  const contentsLinks = [
    ...(page.type === "brand_service" && boilerCover(page)
      ? [{ href: "#boiler-cover", label: "Check manufacturer cover" }]
      : []),
    ...(isRepairPage(page.slug)
      ? [{ href: "#repair-cost", label: "Estimate repair costs" }]
      : []),
    ...(page.type === "service" &&
    (isRepairPage(page.slug) || page.slug === "gas-engineer")
      ? [{ href: "#local-visits", label: "London areas and Sussex visits" }]
      : []),
    ...(page.type === "part_guide" && partQuote(page.slug)
      ? [{ href: "#repair-quote", label: "Check a repair quote" }]
      : []),
    ...(certificate
      ? [{ href: "#repair-after-check", label: "Fault on your report?" }]
      : []),
    ...page.sections.map((section) => ({
      href: `#${seoSectionId(section.heading)}`,
      label: section.heading,
    })),
    ...(page.type === "location_service" && heatingHelp(page)
      ? [
          {
            href: "#council-repairs",
            label: page.location + " Council repairs",
          },
        ]
      : []),
    ...(["service", "location_service", "brand_service"].includes(page.type)
      ? [{ href: "#customer-reviews", label: "Customer reviews" }]
      : []),
    ...(page.faq.length
      ? [{ href: "#page-faq", label: "Frequently asked questions" }]
      : []),
    ...(page.internalLinks?.length
      ? [{ href: "#page-related", label: "Related pages" }]
      : []),
  ];
  return (
    <main className="seo-page gg-content">
      <SeoHero
        company={company}
        page={page}
        summaryItems={summaryItems}
        summaryTitle={summaryTitle}
      />
      {(page.type === "problem" ||
        page.type === "location_service" ||
        page.slug.includes("boiler-repair") ||
        page.slug.includes("gas-") ||
        page.slug.includes("emergency")) && <SafetyNotice />}
      <div className="container">
        {contentsLinks.length > 1 ? (
          <SectionLinks label="On this page" links={contentsLinks} />
        ) : null}
        <div className="row g-4 gg-reading">
          <div className="col-lg-8">{children}</div>
          <div className="col-lg-4">
            <div className="seo-page__sidebar">
              <SeoContactCard company={company} cta={page.cta} />
              {sidebarExtra}
            </div>
          </div>
        </div>
      </div>
      {[
        "boiler-repair",
        "boiler-not-heating-water",
        "radiators-not-heating-up",
        "boiler-not-igniting",
      ].includes(page.slug) && <StoryRow selection="heating" />}
    </main>
  );
};

export default SeoPageScaffold;
