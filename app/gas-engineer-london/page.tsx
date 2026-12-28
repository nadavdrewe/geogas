import Reviews from "@/components/site/Reviews";
import CrewArt from "@/components/site/CrewArt";
import type { Metadata } from "next";
import Link from "@/components/site/SiteLink";
import { ArrowRight, Phone, MapPin } from "lucide-react";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import {
  RateOverview,
  RequestLink,
  SafetyNotice,
} from "@/components/site/Services";
import { getSiteContent } from "@/lib/siteContent";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSeoPagesByType } from "@/lib/seo/content";
import { buildBusinessSchema, buildBreadcrumbs } from "@/lib/seo/schema";
import SeoStructuredData from "@/components/seo/SeoStructuredData";

const path = "/gas-engineer-london";
const description =
  "Find a Gas Safe registered engineer in London. Check call-out rates, arrange a boiler repair or service and book landlord gas safety checks with Geo Gas.";
export async function generateMetadata(): Promise<Metadata> {
  const { global } = await getSiteContent();
  return buildPageMetadata({
    title: "Gas Engineer London | Boiler Repairs & CP12 | Geo Gas",
    description,
    image: {
      url: "/geo/scenes/rooftops.webp",
      width: 758,
      height: 504,
      alt: "London rooftops and St Paul’s Cathedral",
    },
    path,
    siteUrl: global.siteUrl,
    siteName: global.companyName,
  });
}

export default async function London() {
  const [content, locations] = await Promise.all([
    getSiteContent(),
    getSeoPagesByType("location_service"),
  ]);
  const directory = locations
    .filter((page) => page.type === "location_service")
    .filter((page) => !page.noindex);
  const boroughs = directory.filter(
    (page) =>
      page.serviceKey === "gas-engineer" &&
      ["Camden", "Islington", "Hackney"].includes(page.location),
  );
  const labels: Record<string, string> = {
    "gas-engineer": "Gas engineers",
    "boiler-repair": "Boiler repairs",
    "emergency-boiler-repair": "Urgent boiler repairs",
    "boiler-service": "Annual boiler service",
    "gas-safety-certificate": "Gas safety checks",
    "landlord-gas-safety-certificate": "Landlord checks (CP12)",
  };
  const routine = content.pricingPage.serviceItems.filter((item) =>
    /^(boiler servicing|landlord gas inspection)\b/i.test(item.label),
  );
  const company = buildSeoCompanyInfo(content);
  const url = company.siteUrl + path;
  return (
    <>
      <HeaderTwo />
      <main className="gg-site">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Gas engineering in London",
              description,
              areaServed: { "@type": "City", name: "London" },
              url,
              provider: { "@id": company.siteUrl + "/#business" },
            },
            buildBreadcrumbs(company, [
              { name: "Gas engineers in London", path },
            ]),
          ]}
        />
        <section className="gg-title gg-london gg-burst">
          <div className="gg-wrap">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link> / London
            </nav>
            <h1>
              Gas engineers <span>in London</span>
            </h1>
            <p>
              Book a Gas Safe registered engineer for boiler repairs, servicing
              or landlord checks. Call with your postcode to check availability.
            </p>
            <div className="gg-actions">
              <RequestLink job="gas-engineer-london" />
              <a
                className="gg-btn gg-outline"
                href={company.londonOfficePhoneHref}
              >
                <Phone size={18} /> {company.londonOfficePhoneDisplay}
              </a>
            </div>
          </div>
          <CrewArt engineersOnly />
        </section>
        <SafetyNotice />
        <nav className="gg-wrap gg-london-links" aria-label="London services">
          <a href="#home-pricing">
            Check call-out prices <ArrowRight size={16} />
          </a>
          <a href="#london-areas">
            Find your borough <ArrowRight size={16} />
          </a>
          <Link href="/gas-supplier-london">
            Find your gas supplier <ArrowRight size={16} />
          </Link>
        </nav>
        <section className="gg-wrap gg-section gg-pair">
          <div>
            <span className="gg-label">London call-outs</span>
            <h2>Which visit do you need?</h2>
            <p>
              For a breakdown, tell us whether you’ve lost heating, hot water or
              both, the boiler make and any fault code. For a landlord check,
              include the appliance count and renewal date.
            </p>
            <p>
              Booking for a London flat? Include the flat number, who can let us
              in and whether a concierge holds the key to the meter cupboard.
            </p>
            <a className="gg-text" href={company.whatsappHref}>
              Message us on WhatsApp <ArrowRight size={18} />
            </a>
          </div>
          <div className="gg-area">
            {[
              ["boiler-repair", "Heating or hot water has stopped"],
              ["emergency-boiler-repair", "I need an urgent boiler repair"],
              ["boiler-service", "My boiler needs its annual service"],
              ["boiler-installation", "I need a replacement boiler"],
              [
                "landlord-gas-safety-certificate",
                "I need a landlord gas safety record (CP12)",
              ],
            ].map(([slug, label]) => (
              <Link href={"/" + slug} key={slug}>
                {label}
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </section>
        <RateOverview content={content} />
        {routine.length > 0 && (
          <section className="gg-wrap gg-section gg-pair gg-price-list">
            <div>
              <span className="gg-label">Planned visits</span>
              <h2>Boiler servicing and landlord checks in London</h2>
              <p>
                Choose a service for routine boiler maintenance. If you need a
                gas safety record for a rental property, ask for a landlord
                inspection. Tell us about any extra appliances when you book.
              </p>
              <Link className="gg-text" href="/pricing#servicing-prices">
                Extra appliances and bundle prices <ArrowRight size={17} />
              </Link>
            </div>
            <dl>
              {routine.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        <section className="gg-wrap gg-section gg-boroughs" id="london-areas">
          <span className="gg-label">Local coverage</span>
          <h2>Find your area</h2>
          <div className="gg-grid">
            {boroughs.map(({ location, areasCovered }) => (
              <div key={location} className="gg-service">
                <h3>
                  <MapPin size={23} aria-hidden="true" />
                  {location}
                </h3>
                {areasCovered?.length ? <p>{areasCovered.join(", ")}</p> : null}
                {directory
                  .filter((item) => item.location === location)
                  .sort(
                    (a, b) =>
                      Number(b.serviceKey === "gas-engineer") -
                      Number(a.serviceKey === "gas-engineer"),
                  )
                  .map((item) => (
                    <Link
                      key={item.slug}
                      className="gg-text"
                      href={"/" + item.slug}
                      aria-label={
                        (labels[item.serviceKey] || item.linkTitle) +
                        " in " +
                        location
                      }
                    >
                      {labels[item.serviceKey] || item.linkTitle}
                      <ArrowRight size={16} />
                    </Link>
                  ))}
              </div>
            ))}
          </div>
          <p>
            Elsewhere in London?{" "}
            <Link href="/contact?service=gas-engineer-london#request">
              Send your postcode
            </Link>{" "}
            so we can check coverage.
          </p>
        </section>
        <section className="gg-muted">
          <div className="gg-wrap gg-section gg-pair">
            <div>
              <span className="gg-label">London customer reports</span>
              <h2>What happens on a visit?</h2>
              <a
                className="gg-text"
                href="https://www.checkatrade.com/trades/geogasserviceslondon/reviews"
              >
                Read the Checkatrade reviews{" "}
                <ArrowRight size={17} aria-hidden />
              </a>
            </div>
            <div>
              <p>
                <strong>W14 · Annual boiler service</strong>
                <br />A customer reported that the engineer arrived within the
                agreed time slot and completed the service logbook. If you have
                a logbook, leave it near the boiler for your visit.
              </p>
              <p>
                <strong>W1H · Boiler and flue replacement</strong>
                <br />A customer described a complicated replacement and praised
                the team’s communication. For a flat, tell us where the flue
                exits and whether access to a shared area needs arranging.
              </p>
            </div>
          </div>
        </section>
        <Reviews id="london-reviews" />
        <section className="gg-muted" id="gas-supplier">
          <div className="gg-wrap gg-section gg-pair">
            <div>
              <span className="gg-label">Bills and meters</span>
              <h2>Need your energy supplier?</h2>
            </div>
            <div>
              <p>
                Your supplier handles gas bills and tariffs. If you’ve moved or
                need the name on your account, you can look it up by address.
              </p>
              <Link href="/gas-supplier-london" className="gg-text">
                Find your gas supplier in London <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <FooterTwo />
    </>
  );
}
