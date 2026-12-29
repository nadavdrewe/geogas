import RepairExamples from "./RepairExamples";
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

import { londonRates } from "@/lib/repairPricing";
import { gasSafe } from "@/lib/companyRegistration";
import { visitService } from "@/lib/seo/visit";

const path = "/gas-engineer-london";
function repairDescription(
  pricing: Awaited<ReturnType<typeof getSiteContent>>["pricingPage"],
) {
  const rates = londonRates(pricing);
  if (rates)
    return (
      "Gas repairs in London from " +
      rates.first +
      " including VAT for the first hour of labour. Parts extra. Add a parts quote and compare call-out times with our calculator."
    );
  return "Book a Gas Safe registered engineer for gas repairs in London. Check call-out prices, request a boiler repair or call 24/7 for urgent heating faults.";
}
export async function generateMetadata(): Promise<Metadata> {
  const { global, pricingPage } = await getSiteContent();
  const description = repairDescription(pricingPage);
  return buildPageMetadata({
    title: "Gas Repairs in London | Gas Safe Engineers | Geo Gas",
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
    (page) => visitService(page) === "gas-engineer-london",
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
  const description = repairDescription(content.pricingPage);
  const rates = londonRates(content.pricingPage);
  const url = company.siteUrl + path;
  return (
    <>
      <HeaderTwo job="gas-engineer-london" />
      <main className="gg-site">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "Service",
              name: "Gas repairs and boiler services in London",
              serviceType: [
                "Gas appliance repairs",
                "Gas pipework repairs",
                "Boiler repairs",
                "Boiler servicing",
                "Landlord gas safety checks",
              ],
              description,
              areaServed: { "@type": "City", name: "London" },
              url,
              provider: { "@id": company.siteUrl + "/#business" },
            },
            buildBreadcrumbs(company, [
              { name: "Gas repairs in London", path },
            ]),
          ]}
        />
        <section className="gg-title gg-london gg-burst">
          <div className="gg-wrap">
            <nav aria-label="Breadcrumb">
              <Link href="/">Home</Link> / London
            </nav>
            <h1>
              Gas repairs <span>in London</span>
            </h1>
            <p>
              Gas Safe registered engineers for boilers, gas appliances and
              pipework.{" "}
              {rates && (
                <>
                  <strong>{rates.first} including VAT</strong> for the first
                  hour of labour ({rates.period}). Parts extra.{" "}
                </>
              )}
              Call 24/7 for urgent repairs.
            </p>
            <div className="gg-actions">
              <RequestLink job="gas-engineer-london" label="Request a repair" />
              <a
                className="gg-btn gg-outline"
                href={company.emergencyPhoneHref}
              >
                <Phone size={18} /> {company.emergencyPhoneDisplay}
              </a>
            </div>
          </div>
          <CrewArt engineersOnly />
        </section>
        <SafetyNotice />
        <nav className="gg-wrap gg-london-links" aria-label="London services">
          <a href="#home-pricing">
            Gas repair costs <ArrowRight size={16} />
          </a>
          <a href="#gas-turned-off">
            Gas turned off? <ArrowRight size={16} />
          </a>
          <a href="#london-areas">
            Find your borough <ArrowRight size={16} />
          </a>
          <Link href="/emergency-boiler-repair">
            Urgent boiler repairs <ArrowRight size={16} />
          </Link>
        </nav>
        <section className="gg-wrap gg-section gg-pair">
          <div>
            <span className="gg-label">Fault finding and call-outs</span>
            <h2>What needs repairing?</h2>
            <p>
              If a gas appliance has stopped working, tell us which one and
              where it’s fitted. We’ll check the job is within the engineer’s
              qualifications and confirm availability for your postcode.{" "}
              <Link href="#london-repairs">
                See three London repair examples
              </Link>
              .
            </p>
            <p>
              For a boiler breakdown, tell us whether you’ve lost heating, hot
              water or both. Include the make and any fault code on the display.
              Already have a price for parts?{" "}
              <a href="#repair-estimate">Add it to the labour estimate</a>.
            </p>
            <p>
              Booking for a London flat? Include the flat number, who can let us
              in and whether a concierge holds the key to the meter cupboard.
            </p>
            <p>
              Check Geo Gas Services London Ltd on the{" "}
              <a href={gasSafe.register}>Gas Safe Register</a> using business
              number <strong>{gasSafe.number}</strong>.{" "}
              <Link href="/about#company-details">
                See our company details and how to check your engineer’s ID
              </Link>
              .
            </p>
            <a className="gg-text" href={company.whatsappHref}>
              Message us on WhatsApp <ArrowRight size={18} />
            </a>
          </div>
          <div className="gg-area">
            {[
              [
                "contact?service=gas-engineer-london#request",
                "Request a gas appliance or pipework repair",
              ],
              ["boiler-repair", "Heating or hot water has stopped"],
              [
                "boiler-repair#repair-cost",
                "Estimate boiler repair costs including VAT",
              ],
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
        <RateOverview content={content} london />
        <section className="gg-wrap gg-section gg-pair" id="gas-turned-off">
          <div>
            <span className="gg-label">
              After a gas safety check or emergency visit
            </span>
            <h2>Has an engineer turned off your gas?</h2>
            <p>
              If you smell gas or suspect a leak, call the National Gas
              Emergency Service immediately from a safe place on{" "}
              <a href="tel:0800111999">0800 111 999</a>. The call is free.
            </p>
            <p>
              Leave the supply off and follow the engineer’s instructions. Don’t
              use an appliance marked unsafe until a qualified engineer has
              confirmed it’s safe.
            </p>
            <h3>Are gas leak repairs free?</h3>
            <p>
              The emergency engineer’s job is to make things safe. You may need
              to pay for a separate repair to a pipe or appliance in your home.
              If you book Geo Gas, we charge for{" "}
              <a href="#home-pricing">labour and any parts needed</a>.
            </p>
            <p>
              Check the network name on your report. If Cadent referred you
              for help, see{" "}
              <a href="https://cadentgas.com/getting-your-gas-back-on">
                Cadent’s free services for eligible households
              </a>
              . If SGN attended,{" "}
              <a href="https://www.sgn.co.uk/extrahelp">
                check SGN’s priority support
              </a>{" "}
              for temporary heating and cooking facilities.
            </p>
            <p>
              <strong>Lost your gas supply unexpectedly?</strong> If the gas has
              stopped throughout your home and you haven’t run out of prepayment
              credit, call <a href="tel:0800111999">0800 111 999</a> from a safe
              place. See{" "}
              <a href="https://sgn.co.uk/help-and-advice/be-winter-ready/gas-meter-and-supply-issues">
                SGN’s guide to gas supply problems
              </a>
              .
            </p>
          </div>
          <div>
            <h3>Who repairs the gas pipe?</h3>
            <p>
              <strong>Up to the meter.</strong> The gas network looks after the
              supply pipe. Follow the instructions on your report. If Cadent
              attended, you can{" "}
              <a href="https://cadentgas.com/emergency-engineer-visit">
                get a copy of the visit summary
              </a>
              .
            </p>
            <p>
              <strong>The meter itself.</strong> For a blank display or a
              reading problem,{" "}
              <Link href="/gas-supplier-london#find-supplier">
                contact your energy supplier
              </Link>
              .
            </p>
            <p>
              <strong>After the meter.</strong> If the report calls for a Gas
              Safe registered engineer, for example to repair the pipe to your
              hob, tell us your postcode, what the notice says and which
              appliances are off. If you rent, share it with your landlord or
              agent first.
            </p>
            <Link
              href="/contact?service=gas-engineer-london#request"
              className="gg-text"
            >
              Request a follow-up repair <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </section>
        <section className="gg-muted" id="after-gas-safety-check">
          <div className="gg-wrap gg-section gg-pair">
            <div>
              <span className="gg-label">Landlords and letting agents</span>
              <h2>Does your gas safety record (CP12) list a fault?</h2>
              <p>
                A completed check can still leave a repair outstanding. Read
                the fault alongside the action taken. For example, “boiler
                isolated” means the engineer cut off its gas supply. It
                doesn’t tell you the fault was fixed.
              </p>
              <p>
                Arrange repairs promptly. Leave unsafe equipment off until a
                Gas Safe registered engineer confirms it’s safe to use. If a
                heating appliance was disconnected, provide emergency heating
                for your tenant while you arrange repairs.{" "}
                <a href="https://www.hse.gov.uk/GAS/landlords/dealing.htm">
                  Read the HSE guidance for landlords
                </a>
                .
              </p>
              <p>
                <a
                  className="gg-text"
                  href="/info/london-gas-repair-follow-up.pdf"
                  download
                >
                  Download the repair follow-up sheet (PDF)
                </a>
                <br />
                Print it or fill in a private copy. Use one sheet per fault.
              </p>
            </div>
            <div>
              <h3>Arranging a London repair after a check</h3>
              <p>
                <strong>Before you book</strong> — Give us the London postcode,
                the appliance or pipework and the exact fault wording. Tell us
                what’s off, including heating or hot water.
              </p>
              <p>
                <strong>For the visit</strong> — Agree who can let the engineer
                in, who can approve parts and when the tenant will get an update.
              </p>
              <p>
                <strong>Afterwards</strong> — Ask what the engineer repaired,
                what’s safe to use and whether a return visit is needed. Keep
                the repair notes with the original safety record.
              </p>
              <RequestLink
                job="gas-engineer-london"
                label="Request a repair after a check"
              />
            </div>
          </div>
        </section>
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
        <RepairExamples />
        <Reviews id="london-reviews" />
        <section className="gg-muted" id="gas-supplier">
          <div className="gg-wrap gg-section gg-pair">
            <div>
              <span className="gg-label">Help with a fault</span>
              <h2>What’s happening at home?</h2>
              <p>
                Choose the closest symptom to see what to tell the engineer and
                when to call for help.
              </p>
              <div className="gg-area">
                {[
                  ["boiler-not-igniting", "The boiler won’t fire up"],
                  ["boiler-not-heating-water", "The taps run cold"],
                  [
                    "boiler-keeps-losing-pressure",
                    "The boiler keeps losing pressure",
                  ],
                  ["boiler-leaking-water", "Water is dripping from the boiler"],
                  ["radiators-not-heating-up", "The radiators stay cold"],
                ].map(([slug, label]) => (
                  <Link key={slug} href={"/" + slug}>
                    {label}
                    <ArrowRight size={18} />
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h2>Is it a billing issue?</h2>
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
