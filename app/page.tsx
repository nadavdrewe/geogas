import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/site/SiteLink";
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  ShieldCheck,
  ReceiptText,
  Zap,
} from "lucide-react";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import AssistantPanel from "@/components/site/AssistantPanel";
import SubscribeArea from "@/components/containers/home/SubscribeArea";
import {
  ServiceGrid,
  RateOverview,
  RequestLink,
  SafetyNotice,
} from "@/components/site/Services";
import { ComicsFeature } from "@/components/comics/ComicsFeature";
import CrewArt from "@/components/site/CrewArt";
import Enquiry from "@/components/site/Enquiry";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import { buildBusinessSchema } from "@/lib/seo/schema";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { global } = await getSiteContent();
  return buildPageMetadata({
    title: "Gas Engineers in London & Sussex | Geo Gas Services",
    description:
      "Book a Gas Safe registered engineer for boiler repairs, servicing, installation or landlord gas safety checks in London and Sussex. See rates and 24/7 call-outs.",
    path: "/",
    siteUrl: global.siteUrl,
    siteName: global.companyName,
  });
}

export default async function Home() {
  const content = await getSiteContent();
  const company = buildSeoCompanyInfo(content);
  return (
    <>
      <HeaderTwo />
      <main className="gg-site">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: company.name,
              url: company.siteUrl,
              publisher: { "@id": company.siteUrl + "/#business" },
            },
          ]}
        />
        <section className="gg-hero gg-burst">
          <div className="gg-wrap">
            <div className="gg-intro">
              <span className="gg-kicker">
                <Zap size={19} fill="currentColor" /> Your everyday heroes
              </span>
              <h1>
                Gas engineers in <span>London &amp; Sussex</span>
              </h1>
              <p>
                Boiler repairs, servicing and plumbing from your local Gas Safe
                registered team. Available 24/7.
              </p>
              <div className="gg-actions">
                <RequestLink label="Request a visit" />
                <a
                  className="gg-btn gg-outline"
                  href={company.emergencyPhoneHref}
                >
                  <Phone size={18} /> Call 24/7
                </a>
              </div>
            </div>
          </div>
          <CrewArt />
        </section>
        <div className="gg-strip">
          <div className="gg-wrap">
            <span>
              <ShieldCheck />
              Gas Safe registered
            </span>
            <Link href="/emergency-boiler-repair">
              <Clock3 />
              24/7 emergency repairs
            </Link>
            <Link href="/pricing">
              <ReceiptText />
              Upfront pricing
            </Link>
            <Link href="#home-team">
              <MapPin />
              London &amp; Sussex
            </Link>
          </div>
        </div>
        <ServiceGrid />
        <RateOverview content={content} />
        <ComicsFeature />
        <section
          className="gg-wrap gg-section gg-pair gg-cover"
          id="home-contracts"
        >
          <Image
            src="/geo/diagnostics.webp"
            width={1280}
            height={720}
            alt="Boiler instruments and copper pipes"
          />
          <div>
            <span className="gg-label">Home cover</span>
            <h2>Home cover for unexpected repairs</h2>
            <p>
              Heating and plumbing cover starts at{" "}
              {content.contractsPage.packages[0]?.monthlyFrom ||
                content.contractsPage.priceTagValue}
              . Check which repairs each plan includes, what you’ll pay and how
              the limits work.
            </p>
            <Link href="/contracts#contract-plans" className="gg-text">
              Compare the two plans <ArrowRight size={18} />
            </Link>
          </div>
        </section>
        <section className="gg-local" id="home-team">
          <div className="gg-wrap gg-pair gg-section">
            <div>
              <span className="gg-label">London &amp; Sussex</span>
              <h2>Where we work</h2>
              <p>
                We work across London, including Camden, Islington and Hackney,
                and in Sussex, including Brighton, Hove and Haywards Heath. Call
                with your postcode to check availability.
              </p>
              <Link className="gg-text" href="/gas-engineer-london">
                London gas engineers and local rates <ArrowRight size={18} />
              </Link>
            </div>
            <div className="gg-area">
              <a href={company.londonOfficePhoneHref}>
                London office<strong>{company.londonOfficePhoneDisplay}</strong>
                <Phone size={18} />
              </a>
              <a href={company.sussexOfficePhoneHref}>
                Sussex office<strong>{company.sussexOfficePhoneDisplay}</strong>
                <Phone size={18} />
              </a>
              <Link href="/about">
                Meet the heroes behind the vans <ArrowUpRight />
              </Link>
            </div>
          </div>
        </section>
        <section className="gg-wrap gg-section gg-pair" id="home-faq">
          <div id="home-reviews">
            <span className="gg-label">Before you book</span>
            <h2>Common questions</h2>
            <Link className="gg-text" href="/faq">
              View all FAQs <ArrowRight size={18} />
            </Link>
            <div className="gg-feedback">
              Read customer reviews
              {content.global.reviewPlatforms.slice(0, 2).map((item) => (
                <a key={item.name} href={item.href}>
                  {item.name} <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>
          <div className="gg-faq">
            <details>
              <summary>How much will the visit cost?</summary>
              <p>
                The rate depends on the job and the time of day. For hourly
                work, we charge for the first hour, then in 15-minute intervals.
                See{" "}
                <Link href="/pricing">all call-out rates and fixed prices</Link>
                .
              </p>
            </details>
            <details>
              <summary>Can I book without a cover plan?</summary>
              <p>
                Yes. You can{" "}
                <Link href="/contact#request">request a one-off visit</Link> for
                repairs, servicing or a safety check.
              </p>
            </details>
            <details>
              <summary>How do I find my gas supplier in London?</summary>
              <p>
                Look for the company name on a recent bill. If you’ve just
                moved,{" "}
                <Link href="/gas-supplier-london">
                  find your gas supplier by address
                </Link>{" "}
                and check which meter belongs to your flat.
              </p>
            </details>
            <details>
              <summary>What if I need someone urgently?</summary>
              <p>
                For urgent repairs, call{" "}
                <a href={company.emergencyPhoneHref}>
                  {company.emergencyPhoneDisplay}
                </a>{" "}
                at any time. If you smell gas, call the National Gas Emergency
                Service from a safe place on{" "}
                <a href="tel:0800111999">0800 111 999</a>.
              </p>
            </details>
            <details>
              <summary>Can you arrange a landlord gas safety check?</summary>
              <p>
                Yes. Tell us the address, how many gas appliances need checking
                and when your{" "}
                <Link href="/landlord-gas-safety-certificate">CP12 record</Link>{" "}
                is due.
              </p>
            </details>
          </div>
        </section>
        <AssistantPanel />
        <SafetyNotice />
        <Enquiry home />
        <div className="gg-wrap gg-promo">
          <Link href="/competition">
            Everyday Heroes competition <ArrowUpRight size={18} />
          </Link>
          <Link href="/about#home-gallery">
            Watch our installation videos <ArrowUpRight size={18} />
          </Link>
        </div>
        <SubscribeArea />
      </main>
      <FooterTwo />
    </>
  );
}
