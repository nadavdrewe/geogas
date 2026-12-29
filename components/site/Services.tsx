import { labour, londonRates } from "@/lib/repairPricing";
import { LabourEstimate } from "@/components/seo/RepairCost";
import RateFinder from "./RateFinder";
import JobArt from "./JobArt";
import Link from "@/components/site/SiteLink";
import { ArrowRight, CalendarCheck } from "lucide-react";
import type { SiteContent } from "@/data/siteContent";
import { jobs, requestPath, type JobKey } from "./jobs";

const services: {
  title: string;
  job: JobKey;
  text: string;
  enquiry?: boolean;
}[] = [
  {
    title: "Boiler repairs",
    job: "boiler-repair",
    text: "No heating, no hot water or a fault code?",
  },
  {
    title: "Boiler servicing",
    job: "boiler-service",
    text: "Annual checks for your boiler, controls and flue.",
  },
  {
    title: "Gas safety checks",
    job: "landlord-gas-safety-certificate",
    text: "Landlord inspections and CP12 records.",
  },
  {
    title: "New boilers",
    job: "boiler-installation",
    text: "Compare replacements and installation costs.",
  },
  {
    title: "Plumbing",
    job: "plumbing",
    text: "Leaks, dripping taps, faulty toilets and pipes.",
    enquiry: true,
  },
  {
    title: "Drainage",
    job: "drains",
    text: "Slow, blocked or leaking internal drains.",
    enquiry: true,
  },
  {
    title: "Gas engineers",
    job: "gas-engineer",
    text: "Gas appliances, pipework and fault finding.",
  },
  {
    title: "Building & carpentry",
    job: "building",
    text: "Home repairs, woodwork and finishing touches.",
    enquiry: true,
  },
  {
    title: "Home cover",
    job: "contracts",
    text: "Compare monthly plans and cover limits.",
  },
];

export function ServiceGrid({
  full = false,
  children,
}: {
  full?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section
      className="gg-wrap gg-section"
      id="service-options"
      aria-labelledby="home-services-heading"
    >
      <div className="gg-heading">
        <div>
          <span className="gg-label">Our services</span>
          <h2 id="home-services-heading">What do you need help with?</h2>
        </div>
        <Link
          className="gg-text"
          href={full ? "/emergency-boiler-repair" : "/services"}
        >
          {full ? "Urgent boiler repairs" : "All services"}{" "}
          <ArrowRight size={18} />
        </Link>
      </div>
      {children}
      <div className="gg-grid gg-jobs">
        {services
          .slice(0, full ? services.length : 6)
          .map(({ title, job, text, enquiry }) => (
            <Link
              key={job}
              href={enquiry ? requestPath(job) : "/" + job}
              id={job === "plumbing" || job === "drains" ? job : undefined}
              className="gg-job"
            >
              <div className="gg-job-art">
                <JobArt art={jobs[job].art} />
              </div>
              <div className="gg-job-copy">
                <h3>{title}</h3>
                <p>{text}</p>
                <span>
                  {enquiry
                    ? "Request a visit"
                    : job === "contracts"
                      ? "Compare plans"
                      : "View service"}{" "}
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}

export function RateOverview({
  content,
  london = false,
}: {
  content: SiteContent;
  london?: boolean;
}) {
  const pricing = content.pricingPage;
  const rates = london ? londonRates(pricing) : null;
  return (
    <section className="gg-muted" id="home-pricing">
      <div className="gg-wrap gg-pair gg-section">
        <div>
          <span className="gg-label">Call-out prices</span>
          <h2>
            {london
              ? "How much does a gas repair in London cost?"
              : "What will a visit cost?"}
          </h2>
          {rates && (
            <>
              <p>
                <strong>{rates.period} · {rates.first} for the first hour</strong>{" "}
                including VAT, then {rates.extra} per extra 15 minutes. A
                90-minute visit at this rate costs {rates.ninety} in labour.
                If your parts quote is £45 including VAT, that brings the
                estimate to {labour(rates.lowestPence, 90, 4500).combined}.
              </p>
              <table className="gg-repair-bands">
                <caption>Gas and boiler labour including VAT</caption>
                <thead>
                  <tr>
                    <th scope="col">Visit time</th>
                    <th scope="col">First hour</th>
                    <th scope="col">Extra 15 min</th>
                  </tr>
                </thead>
                <tbody>
                  {rates.bands.map(({ period, pence }) => (
                    <tr key={period}>
                      <th scope="row">{period}</th>
                      <td>{labour(pence, 60).total}</td>
                      <td>{labour(pence, 15).total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          <p>{pricing.description}</p>
          <p>
            For a boiler service or landlord check, see our{" "}
            <Link href="/pricing#servicing-prices">servicing prices</Link>.
          </p>
          <Link className="gg-text" href="/pricing">
            All rates and fixed prices <ArrowRight size={18} />
          </Link>
        </div>
        {london ? (
          <div className="gg-repair-quote" id="repair-estimate">
            {rates ? (
              <>
                <h3>Gas repair cost calculator</h3>
                <LabourEstimate bands={rates.bands} />
              </>
            ) : (
              <p>Ask our team to confirm the labour rate for your visit.</p>
            )}
            <RequestLink job="gas-engineer-london" label="Request a repair" />
            <p>
              Need a different trade?{" "}
              <Link href="/pricing#callout-rates">Plumbing and drain rates</Link>
            </p>
          </div>
        ) : (
          <RateFinder categories={pricing.hourlyCategories} />
        )}
      </div>
    </section>
  );
}

export function SafetyNotice() {
  return (
    <aside className="gg-notice" aria-label="Gas emergency">
      <div className="gg-wrap">
        Smell gas or suspect a carbon monoxide leak? From a safe place, call the
        National Gas Emergency Service immediately on{" "}
        <a href="tel:0800111999">0800 111 999</a>.
      </div>
    </aside>
  );
}

export function RequestLink({
  job = "",
  label = "Request a visit",
}: {
  job?: string;
  label?: string;
}) {
  return (
    <Link className="gg-btn" href={requestPath(job)}>
      <CalendarCheck size={19} />
      {label}
      <ArrowRight size={18} />
    </Link>
  );
}
