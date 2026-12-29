import Link from "@/components/site/SiteLink";
import LondonHeatingHelp from "@/components/seo/LondonHeatingHelp";
import { SeoCompanyInfo } from "@/lib/seo/company";
import SeoBulletPanel from "@/components/seo/SeoBulletPanel";
import SeoCtaStrip from "@/components/seo/SeoCtaStrip";
import SeoFaqBlock from "@/components/seo/SeoFaqBlock";
import SeoInternalLinks from "@/components/seo/SeoInternalLinks";
import SeoPageScaffold from "@/components/seo/SeoPageScaffold";
import SeoReviewsBlock from "@/components/seo/SeoReviewsBlock";
import SeoSectionList from "@/components/seo/SeoSectionList";
import { LocationServicePage } from "@/lib/seo/types";

type LocationServicePageTemplateProps = {
  company: SeoCompanyInfo;
  page: LocationServicePage;
};

const LocationServicePageTemplate = ({
  company,
  page,
}: LocationServicePageTemplateProps) => {
  return (
    <SeoPageScaffold
      company={company}
      page={page}
      summaryTitle={`${page.location} coverage`}
      summaryItems={[
        { label: "Local visits", value: page.localProof || `${page.location} coverage` },
        { label: "Nearby areas", value: page.nearbyAreas.join(", ") },
      ]}
      sidebarExtra={
        <>
          {page.areasCovered?.length ? (
            <SeoBulletPanel items={page.areasCovered} title={`Areas we cover in ${page.location}`} />
          ) : null}
        </>
      }
    >
      <SeoSectionList sections={page.sections} />
      <LondonHeatingHelp page={page} />
      {page.serviceKey === "landlord-gas-safety-certificate" && (
        <section className="seo-page__card">
          <h2>Was a fault found during the check?</h2>
          <p>
            Check what the engineer left switched off and whether a repair
            is still due. If you manage a rental in {page.location}, use our
            printable sheet to agree access and the next update for the tenant.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#after-gas-safety-check">
            Get the repair sheet and arrange a visit
          </Link>
        </section>
      )}
      <SeoReviewsBlock page={page} />
      <SeoFaqBlock faq={page.faq} />
      <SeoInternalLinks links={page.internalLinks || []} />
      <SeoCtaStrip company={company} cta={page.cta} />
    </SeoPageScaffold>
  );
};

export default LocationServicePageTemplate;

