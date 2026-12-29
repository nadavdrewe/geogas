import { getSeoPagesByType } from "@/lib/seo/content";
import { ArrowRight } from "lucide-react";
import { isRepairPage } from "@/lib/seo/repairPages";
import { getSiteContent } from "@/lib/siteContent";
import RepairCost from "@/components/seo/RepairCost";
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

const ServicePageTemplate = async ({
  company,
  page,
}: ServicePageTemplateProps) => {
  const { featureImage } = getSeoPageVisuals(page);

  const pricing = isRepairPage(page.slug)
    ? (await getSiteContent()).pricingPage
    : null;
  const urgent = page.slug === "emergency-boiler-repair";
  const showAreas = isRepairPage(page.slug) || page.slug === "gas-engineer";
  const localPages = showAreas
    ? (await getSeoPagesByType("location_service"))
        .filter((local) => local.type === "location_service")
        .filter(
          (local) => !local.noindex && local.parentServiceSlug === page.slug,
        )
        .sort((a, b) => a.location.localeCompare(b.location))
    : [];
  const sussex = page.areasCovered.filter((area) =>
    ["Brighton", "Hove", "Haywards Heath"].includes(area),
  );
  const otherAreas = page.areasCovered.filter(
    (area) =>
      !sussex.includes(area) &&
      !localPages.some((local) => local.location === area),
  );
  const localPaths = new Set(localPages.map((local) => "/" + local.slug));
  if (showAreas) localPaths.add("/gas-engineer-london");
  const related = (page.internalLinks || []).filter(
    (link) => !localPaths.has(link.href),
  );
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
        <SeoBulletPanel
          items={showAreas ? otherAreas : page.areasCovered}
          title={showAreas ? "Other areas covered" : "Areas covered"}
        />
      }
    >
      {pricing && (
        <RepairCost
          category={pricing.hourlyCategories.find((item) =>
            /gas|boiler/i.test(item.title),
          )}
          terms={pricing.description}
          urgent={urgent}
          phone={company.emergencyPhoneDisplay}
          phoneHref={company.emergencyPhoneHref}
        />
      )}
      {showAreas && (
        <section id="local-visits" className="seo-page__card">
          <h2>
            {urgent
              ? "Urgent boiler repairs"
              : page.slug === "boiler-repair"
                ? "Boiler repairs"
                : "Gas engineers"}{" "}
            by area
          </h2>
          <p>
            {urgent ? "Call the 24-hour line" : "Call London"} on{" "}
            <a
              href={
                urgent
                  ? company.emergencyPhoneHref
                  : company.londonOfficePhoneHref
              }
            >
              {urgent
                ? company.emergencyPhoneDisplay
                : company.londonOfficePhoneDisplay}
            </a>{" "}
            with your postcode to check when an engineer can visit.
          </p>
          <div className="seo-page__links-grid">
            {localPages.map((local) => (
              <Link
                key={local.slug}
                href={"/" + local.slug}
                className="seo-page__link"
              >
                {local.location} <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
            <Link href="/gas-engineer-london" className="seo-page__link">
              London repairs and prices{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <p>
            For {urgent && "routine "}Sussex visits
            {sussex.length > 0 &&
              ", including " +
                new Intl.ListFormat("en-GB").format(sussex) +
                ","}{" "}
            call{" "}
            <a href={company.sussexOfficePhoneHref}>
              {company.sussexOfficePhoneDisplay}
            </a>
            .
          </p>
        </section>
      )}
      {page.slug === "gas-safety-certificate" && (
        <section id="repair-after-check" className="seo-page__card">
          <h2>Has an appliance been switched off?</h2>
          <p>
            Leave it off and follow the engineer’s instructions. Check which
            appliance the notice names and whether it calls for further work.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#gas-turned-off">
            Gas repairs in London after a safety visit
          </Link>
        </section>
      )}
      {page.slug === "landlord-gas-safety-certificate" && (
        <section id="repair-after-check" className="seo-page__card">
          <h2>What if the CP12 shows a defect?</h2>
          <p>
            Check the action recorded against each fault. If repairs are
            outstanding, arrange them promptly with a Gas Safe registered
            engineer. Keep any unsafe appliance out of use.
          </p>
          <Link
            className="gg-text"
            href="/gas-engineer-london#after-gas-safety-check"
          >
            Plan a London repair after a landlord check
          </Link>
          <p>
            If the letting agent is arranging access, agree who can approve
            parts and when the tenant will hear back. Keep a private copy of the
            repair plan alongside the engineer’s notes.
          </p>
          <a
            className="gg-text"
            href="/info/london-gas-repair-follow-up.pdf"
            download
          >
            Download the repair follow-up sheet (PDF)
          </a>
        </section>
      )}
      <SeoSectionList sections={page.sections.slice(0, 1)} />
      {page.slug === "gas-safety-certificate" && (
        <section className="seo-page__card">
          <h2>Which visit should I book?</h2>
          <p>
            If you let the property,{" "}
            <Link href="/landlord-gas-safety-certificate">
              book a landlord check (CP12)
            </Link>
            . For routine boiler maintenance, see{" "}
            <Link href="/boiler-service">what a boiler service includes</Link>.
          </p>
          <p>
            If the boiler has stopped producing heat or hot water,{" "}
            <Link href="/boiler-repair#repair-cost">
              estimate the cost of a boiler repair
            </Link>
            .
          </p>
          <a
            className="gg-text"
            href="https://www.hse.gov.uk/gas/domestic/faqownerocc.htm"
          >
            HSE gas safety advice for homeowners
          </a>
        </section>
      )}
      {page.slug === "landlord-gas-safety-certificate" && (
        <section className="seo-page__card">
          <h2>What will the inspection cost?</h2>
          <p>
            Check the{" "}
            <Link href="/pricing#servicing-prices">
              landlord inspection and extra appliance prices
            </Link>{" "}
            for your appointment time. If the engineer finds a fault, ask how
            much the repair will cost before agreeing to the work.
          </p>
          <p>
            Read the Health and Safety Executive’s guidance on{" "}
            <a href="https://www.hse.gov.uk/gas/landlords/gassaferecord.htm">
              giving tenants their record
            </a>{" "}
            and{" "}
            <a href="https://www.hse.gov.uk/gas/landlords/dealing.htm">
              helping a tenant left without heating
            </a>
            .
          </p>
        </section>
      )}
      {pricing && (
        <section className="seo-page__card">
          <h2>
            {urgent
              ? "No heating in a London flat?"
              : "What to have ready for your engineer"}
          </h2>
          {urgent ? (
            <>
              <p>
                If your whole block has lost heat, report it to the building
                manager or communal heating provider. If you rent a flat with
                its own boiler, tell your landlord or agent and agree who can
                authorise the work.
              </p>
              <p>
                For a private boiler, tell the team how to get in after hours.
                Let us know if the porter needs the engineer’s name or if access
                to a locked plant room needs arranging.
              </p>
              <Link
                className="gg-text"
                href="/gas-engineer-london#london-areas"
              >
                Check London areas and local services
              </Link>
            </>
          ) : (
            <>
              <p>
                Note when the problem started and whether it affects the taps,
                radiators or both. A photo of the display can help with
                intermittent faults. Leave the boiler casing closed.
              </p>
              <p>
                Ask to see the engineer’s Gas Safe ID. You can{" "}
                <a href="https://www.hse.gov.uk/gas/gas-safe-register-check.htm">
                  check their qualifications using the licence number
                </a>
                .
              </p>
              <Link className="gg-text" href="/emergency-boiler-repair">
                Need an urgent boiler repair?
              </Link>
            </>
          )}
        </section>
      )}
      {page.slug === "gas-engineer" && (
        <section className="seo-page__card">
          <h2>Booking a repair in London?</h2>
          <p>
            Check the{" "}
            <Link href="/gas-engineer-london#home-pricing">
              London call-out rates
            </Link>{" "}
            before booking. If an emergency engineer has already made your home
            safe, keep the report handy so you can explain which part needs
            attention.
          </p>
          <p>
            See how a customer in W2 described a{" "}
            <Link href="/gas-engineer-london#london-repairs">
              boiler, flue and pipework repair
            </Link>
            . Before work starts, ask to see the engineer’s Gas Safe ID card.
            The back lists the types of work they’re qualified to do.{" "}
            <a href="https://www.hse.gov.uk/gas/gas-safe-register-check.htm">
              Check the engineer’s registration
            </a>
            .
          </p>
          <p>
            <Link
              className="gg-text"
              href="/gas-engineer-london#gas-turned-off"
            >
              After an engineer has turned off your gas
            </Link>
          </p>
        </section>
      )}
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
      <SeoReviewsBlock page={page} />
      <SeoFaqBlock faq={page.faq} />
      <SeoInternalLinks links={related} />
      <SeoCtaStrip company={company} cta={page.cta} />
    </SeoPageScaffold>
  );
};

export default ServicePageTemplate;
