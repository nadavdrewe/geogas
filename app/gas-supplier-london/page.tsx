import Link from "@/components/site/SiteLink";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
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
import styles from "./supplier.module.css";

const path = "/gas-supplier-london";
const heading = "Who is my gas supplier in London?";
const description =
  "Find your gas supplier by postcode, check the right meter for a London flat and see who to contact about bills, a house move or a boiler fault.";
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
          text="Your latest gas bill names your supplier. If you’ve just moved, use your postcode and full address to find out who supplies your home."
        />
        <SafetyNotice />
        <section className={"gg-wrap gg-section " + styles.lookup}>
          <div>
            <span className="gg-label">No bill to hand?</span>
            <h2>Find the supplier for your address</h2>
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
              it.
            </p>
          </div>
          <aside className={styles.flat}>
            <h3>
              <MapPin aria-hidden="true" />
              Which flat is yours?
            </h3>
            <p>
              A converted house might list “Flat A” on the gas account and
              “Ground floor” on the tenancy agreement. Check the flat number and
              compare the MPRN with your bill before choosing an account.
            </p>
            <p>
              If you can’t match the address, ask your landlord or managing
              agent and check the{" "}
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
        <section className="gg-muted">
          <div className="gg-wrap gg-section">
            <span className="gg-label">London homes and rentals</span>
            <h2>Who should I contact?</h2>
            <div className={"gg-grid " + styles.options}>
              <div className="gg-service">
                <h3>
                  <House aria-hidden="true" />
                  Just moved in
                </h3>
                <p>
                  If you pay for gas directly, give the existing supplier your
                  move-in date and opening meter reading. Keep a copy for your
                  first bill.
                </p>
                <a
                  href={
                    advice +
                    "moving-home-your-energy-supply/moving-home-dealing-with-your-energy-supply/"
                  }
                  className="gg-text"
                >
                  Moving home checklist <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="gg-service">
                <h3>
                  <FileText aria-hidden="true" />
                  Bills and tariffs
                </h3>
                <p>
                  Your supplier handles payments, meter readings and tariff
                  changes. If heating comes through a communal system, ask the
                  building manager who bills your flat for heat.
                </p>
                <a
                  href="https://www.ofgem.gov.uk/your-energy-supply/how-manage-your-energy-supply/switch-your-home-energy-supplier"
                  className="gg-text"
                >
                  Ofgem’s switching guide <ArrowUpRight size={17} />
                </a>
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
                  south London. Your neighbours can still have different
                  suppliers.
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
      </main>
    </SeoSiteShell>
  );
}
