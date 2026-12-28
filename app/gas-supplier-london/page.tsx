import Link from "@/components/site/SiteLink";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  FileDown,
  House,
  MapPin,
} from "lucide-react";
import SeoSiteShell from "@/components/seo/SeoSiteShell";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import Intro from "@/components/site/Intro";
import { SafetyNotice } from "@/components/site/Services";
import { getSiteContent } from "@/lib/siteContent";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBusinessSchema, buildBreadcrumbs } from "@/lib/seo/schema";
import TariffComparison from "./TariffComparison";
import styles from "./supplier.module.css";

const path = "/gas-supplier-london";
const heading = "Who is my gas supplier in London?";
const description =
  "Find your gas supplier by postcode and check which meter belongs to your London flat. See who to call about a bill, a heating fault or a boiler repair.";
const advice =
  "https://www.citizensadvice.org.uk/consumer/energy/energy-supply/";

export async function generateMetadata() {
  const { global } = await getSiteContent();
  return buildPageMetadata({
    title: heading + " | Geo Gas Services",
    description,
    path,
    siteUrl: global.siteUrl,
    siteName: global.companyName,
    image: {
      url: "/geo/scenes/search.webp",
      width: 758,
      height: 504,
      alt: "A London street map and magnifying glass",
    },
  });
}

export default async function SupplierGuide() {
  const company = buildSeoCompanyInfo(await getSiteContent());
  const url = company.siteUrl + path;
  return (
    <SeoSiteShell>
      <main className="gg-site">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: heading,
              description,
              url,
              inLanguage: "en-GB",
              publisher: { "@id": company.siteUrl + "/#business" },
            },
            buildBreadcrumbs(company, [
              { name: "Find your gas supplier", path },
            ]),
          ]}
        />
        <Intro
          pose="mia_normal"
          scene="search"
          crumb="Find your gas supplier"
          title="Who is my gas supplier"
          accent="in London?"
          text="Your gas bill names your supplier. Geo Gas repairs boilers and gas appliances. We don’t sell gas or manage energy accounts."
        />
        <SafetyNotice />
        <nav className="gg-wrap gg-london-links" aria-label="Who to contact">
          <a href="#find-supplier">
            Bills and meters <ArrowRight size={16} />
          </a>
          <Link href="/gas-engineer-london">
            Gas repairs in London <ArrowRight size={16} />
          </Link>
          <Link href="/emergency-boiler-repair">
            No heating or hot water? <ArrowRight size={16} />
          </Link>
        </nav>
        <section
          id="find-supplier"
          className={"gg-wrap gg-section " + styles.lookup}
        >
          <div>
            <span className="gg-label">No bill to hand?</span>
            <h2>Find your gas supplier by postcode</h2>
            <p>
              Enter your postcode on Find My Supplier and choose the exact house
              or flat. The result shows your gas supplier and the Meter Point
              Reference Number (MPRN) for that supply.
            </p>
            <a className="gg-btn" href="https://findmysupplier.energy/">
              Open Find My Supplier{" "}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className={styles.note}>
              You enter your address on the lookup site. Geo Gas won’t receive
              it. If you’re a letting agent, get the occupier’s permission
              before searching on their behalf.
            </p>
            <Link className="gg-text" href="/boiler-repair#repair-cost">
              Check boiler repair costs <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <aside className={styles.flat}>
            <h3>
              <MapPin aria-hidden="true" />
              Which flat is yours?
            </h3>
            <p>
              Your tenancy may say “Ground floor” while the lookup lists “Flat
              A” and “Flat B”. Ask your letting agent which flat matches the
              meter on your check-in inventory. Don’t guess from the order of
              the flats.
            </p>
            <p>
              If your flat is missing or you still can’t match it, check the{" "}
              <a
                href={
                  advice +
                  "moving-home-your-energy-supply/find-out-who-your-gas-or-electricity-supplier-is/"
                }
              >
                Meter Number Helpline details
              </a>
              .
            </p>
          </aside>
        </section>
        <section
          className={"gg-wrap gg-section gg-pair " + styles.decisions}
          id="moving-in"
        >
          <div className={styles.checklist}>
            <span className="gg-label">Moving into a London flat</span>
            <h2>Your first gas bill</h2>
            <ol>
              <li>
                Check your tenancy agreement to see who pays for gas and who
                pays for heating.
              </li>
              <li>
                If you pay for gas directly, keep a dated photo of the opening
                reading and meter number on moving day.
              </li>
              <li>
                Give the current supplier your move-in date and reading. Compare
                both with your first bill.
              </li>
            </ol>
            <div className={styles.resources}>
              <a
                className="gg-text"
                href="/info/london-gas-handover.pdf"
                download
              >
                <FileDown size={19} aria-hidden /> Download the gas handover
                sheet (PDF)
              </a>
              <a
                className="gg-text"
                href={
                  advice +
                  "moving-home-your-energy-supply/moving-home-dealing-with-your-energy-supply/"
                }
              >
                Citizens Advice moving checklist{" "}
                <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
          </div>
          <div className="gg-faq">
            <h2>Who can help?</h2>
            <details>
              <summary>My flat isn’t listed. What do I ask the agent?</summary>
              <p>
                “Can you confirm the address used for the gas account, the meter
                serial number for my flat and the move-in reading? Is heating
                billed separately?” Ask for the details of your flat only. If
                you still can’t identify the supplier, use the Meter Number
                Helpline linked above.
              </p>
            </details>
            <details>
              <summary>
                Does the MPRN have to match the number on my meter?
              </summary>
              <p>
                The MPRN identifies the gas supply point. The serial number
                identifies the physical meter. Compare the MPRN on your bill
                with Find My Supplier, then check any serial number on the bill
                against the meter. If the numbers don’t match, ask the supplier
                to check which flat they’re billing.{" "}
                <a
                  href={
                    advice +
                    "problems-with-your-energy-bill/check-if-youre-responsible-for-paying-an-energy-bill/"
                  }
                >
                  Check a bill with Citizens Advice
                </a>
                .
              </p>
            </details>
            <details>
              <summary>
                Heating is included in my rent. Do I need a gas account?
              </summary>
              <p>
                Ask the landlord what the rent covers. A shared boiler can
                supply heat to the whole block while a gas hob in your flat has
                its own meter. Ask who bills for each and who handles heating
                faults.{" "}
                <a href="https://www.ofgem.gov.uk/low-carbon/heat-networks">
                  How heat networks work
                </a>
                .
              </p>
            </details>
            <details>
              <summary>Can I choose a cheaper gas supplier in London?</summary>
              <p>
                If you pay a supplier directly, compare offers using your annual
                gas use, the daily standing charge, unit rate and any exit fees.{" "}
                <a href="#compare-gas-tariffs">
                  Use the calculator at the end of this guide
                </a>{" "}
                or{" "}
                <a href="https://www.ofgem.gov.uk/your-energy-supply/how-manage-your-energy-supply/switch-your-home-energy-supplier">
                  see Ofgem’s switching guide
                </a>
                .
              </p>
            </details>
            <details>
              <summary>
                I know my supplier but my boiler has stopped working
              </summary>
              <p>
                For a rented home, report the fault to your landlord or agent.
                For shared heating, contact the building manager. If you’re
                responsible for a private boiler, you can{" "}
                <Link href="/gas-engineer-london">
                  check London call-out rates
                </Link>{" "}
                or <Link href="/boiler-repair">request a boiler repair</Link>.
              </p>
            </details>
          </div>
        </section>
        <section className="gg-muted">
          <div className="gg-wrap gg-section">
            <span className="gg-label">London homes and rentals</span>
            <h2>Who supplies what?</h2>
            <div className={"gg-grid " + styles.options}>
              <div className="gg-service">
                <h3>
                  <FileText aria-hidden="true" />
                  Gas supplier
                </h3>
                <p>
                  Contact the company on your gas bill about a blank meter
                  display, a missing reading or a top-up problem. For a damaged
                  meter or suspected leak, call{" "}
                  <a href="tel:0800111999">0800 111 999</a> from a safe place
                  immediately.
                </p>
                <a href="#find-supplier" className="gg-text">
                  Find your supplier <ArrowRight size={17} aria-hidden />
                </a>
              </div>
              <div className="gg-service">
                <h3>
                  <House aria-hidden="true" />
                  Shared heating
                </h3>
                <p>
                  If one system heats several flats, the heat supplier may bill
                  you through a service charge. Council residents can check
                  local arrangements.
                </p>
                <div className={styles.councils}>
                  <a href="https://www.camden.gov.uk/heating-hot-water-and-gas-supply-service-charge">
                    Camden heat charges
                  </a>
                  <a href="https://www.islington.gov.uk/housing/repairs-and-estate-management/estate-management/communal-heating">
                    Islington communal heating
                  </a>
                </div>
              </div>
              <div className="gg-service">
                <h3>
                  <MapPin aria-hidden="true" />
                  Street pipes
                </h3>
                <p>
                  The gas network looks after the pipes in your street.{" "}
                  <a href="https://cadentgas.com/mynetwork">Cadent</a> operates
                  in north London and{" "}
                  <a href="https://www.sgn.co.uk/local-gas-work">SGN</a> in
                  south London.
                </p>
                <a
                  className="gg-text"
                  href="https://cadentgas.com/help-and-advice/who-is-my-gas-supplier"
                >
                  How supply works <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="gg-wrap gg-section gg-pair">
          <div>
            <span className="gg-label">Gas engineering</span>
            <h2>Is the problem with your boiler?</h2>
            <p>
              Geo Gas Services repairs and services gas appliances. For mains
              gas tariffs and billing, contact the supplier on your account. For
              a boiler fault, have the make, any error code and your postcode
              ready when you call.
            </p>
          </div>
          <div className="gg-area">
            <Link href="/gas-engineer-london#gas-turned-off">
              After an engineer turns off your gas <ArrowRight size={18} />
            </Link>
            <Link href="/gas-engineer-london">
              London gas engineers and rates <ArrowRight size={18} />
            </Link>
            <Link href="/boiler-repair">
              Boiler repairs <ArrowRight size={18} />
            </Link>
            <Link href="/landlord-gas-safety-certificate">
              Landlord gas safety checks <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <section
          id="compare-gas-tariffs"
          aria-labelledby="tariff-heading"
          className={"gg-wrap gg-section gg-pair " + styles.compare}
        >
          <div>
            <span className="gg-label">Gas tariff calculator</span>
            <h2 id="tariff-heading">Which offer costs less?</h2>
            <p>
              Use the annual gas estimate from your bill, rounded to whole kWh.
              For each single-rate offer, enter the prices for your postcode in
              pence, including VAT. If the price is 6.2p per kWh, enter 6.2.
            </p>
            <p>
              We multiply your annual use by the unit rate, add 365 days of
              standing charges and divide by 100 to get pounds. A lower unit
              rate can still mean a higher bill if the daily charge is higher.
            </p>
            <p>
              These estimates assume unchanged rates and exclude exit fees,
              discounts and other extras. Check those before you switch.{" "}
              <a
                href={
                  advice + "get-a-better-energy-deal/choosing-energy-tariff/"
                }
              >
                How to choose a tariff with Citizens Advice
              </a>
              .
            </p>
            <p>
              Geo Gas doesn’t sell energy. Your figures stay on this device.
            </p>
          </div>
          <TariffComparison />
        </section>
      </main>
    </SeoSiteShell>
  );
}
