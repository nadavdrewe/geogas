import Link from "@/components/site/SiteLink";
import { SeoCompanyInfo } from "@/lib/seo/company";
import SeoBulletPanel from "@/components/seo/SeoBulletPanel";
import SeoCtaStrip from "@/components/seo/SeoCtaStrip";
import SeoFaqBlock from "@/components/seo/SeoFaqBlock";
import SeoInternalLinks from "@/components/seo/SeoInternalLinks";
import SeoPageScaffold from "@/components/seo/SeoPageScaffold";
import SeoReviewsBlock from "@/components/seo/SeoReviewsBlock";
import SeoSectionList from "@/components/seo/SeoSectionList";
import SeoVisualFeature from "@/components/seo/SeoVisualFeature";
import { getSeoPageVisuals } from "@/lib/seo/pageVisuals";
import { ServicePage } from "@/lib/seo/types";

type ServicePageTemplateProps = {
  company: SeoCompanyInfo;
  page: ServicePage;
};

const ServicePageTemplate = ({ company, page }: ServicePageTemplateProps) => {
  const { featureImage } = getSeoPageVisuals(page);

  return (
    <SeoPageScaffold
      company={company}
      page={page}
      summaryTitle="Service overview"
      summaryItems={[
        { label: "Pricing", value: page.pricingGuidance || "Call for pricing" },
        { label: "Areas covered", value: page.areasCovered.join(", ") },
        {
          label: "Local proof",
          value: page.localProof || "London and Sussex call-out coverage",
        },
      ]}
      sidebarExtra={
        <SeoBulletPanel items={page.areasCovered} title="Areas covered" />
      }
    >
      <SeoSectionList sections={page.sections.slice(0, 1)} />
      {featureImage ? <SeoVisualFeature image={featureImage} /> : null}
      <SeoSectionList sections={page.sections.slice(1)} />
      {page.slug === "landlord-gas-safety-certificate" && (
        <section className="seo-page__card">
          <h2>Handing over the keys to a new tenant?</h2>
          <p>
            Show the tenant which meter serves the flat and record the opening
            reading together. Explain whether the rent covers heating or the
            tenant pays a supplier directly. The gas safety record covers the
            appliance check. It won’t tell a tenant who bills them for gas.
          </p>
          <Link className="gg-text" href="/gas-supplier-london">
            Find the gas supplier for a London rental
          </Link>
          <p>
            <a
              className="gg-text"
              href="/info/london-gas-handover.pdf"
              download
            >
              Download the meter handover sheet (PDF)
            </a>
          </p>
        </section>
      )}
      <SeoBulletPanel
        items={page.trustSignals || []}
        title="About our engineers"
      />
      <SeoReviewsBlock reviews={page.reviews || []} />
      <SeoFaqBlock faq={page.faq} />
      <SeoInternalLinks links={page.internalLinks || []} />
      <SeoCtaStrip company={company} cta={page.cta} />
    </SeoPageScaffold>
  );
};

export default ServicePageTemplate;
