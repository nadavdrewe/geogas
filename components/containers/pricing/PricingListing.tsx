"use client";
import { ArrowRight, ArrowDown } from "lucide-react";
import { requestPath } from "@/components/site/jobs";
import { needsConfirmation } from "@/lib/pricingHours";
import { HourlyPrice, trade } from "@/components/site/RateFinder";
import { priceSections } from "@/lib/priceSections";
import Link from "@/components/site/SiteLink";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { RequestLink } from "@/components/site/Services";

export default function PricingListing() {
  const { content } = useSiteContent();
  const prices = content.pricingPage;
  const sections = priceSections(prices);
  return (
    <div className="gg-wrap gg-section gg-price-page">
      <nav className="gg-jump" aria-label="Pricing categories">
        <a href="#callout-rates">
          Hourly rates <ArrowDown size={16} aria-hidden="true" />
        </a>
        {sections.map((s) => (
          <a key={s.id} href={"#" + s.id}>
            {s.title} <ArrowDown size={16} aria-hidden="true" />
          </a>
        ))}
      </nav>
      <section id="callout-rates">
        <h2>Hourly call-out rates</h2>
        <p>
          {prices.description} These hourly prices cover labour. Parts and
          return visits cost extra. If your visit crosses two time bands, ask
          us to confirm the total.
        </p>
        <div className="gg-grid">
          {prices.hourlyCategories.map((c) => {
            const { Icon, job } = trade(c.title);
            return (
              <div className="gg-rates" key={c.title}>
                <h3>
                  <Icon aria-hidden="true" />
                  {c.title}
                </h3>
                <dl>
                  {c.rates.map((r) => (
                    <div key={r.period}>
                      <dt>{r.period}</dt>
                      <HourlyPrice price={r.price} />
                    </div>
                  ))}
                </dl>
                {job === "gas-engineer" && (
                  <p>
                    <Link
                      className="gg-text"
                      href="/gas-engineer-london#home-pricing"
                    >
                      Estimate a London gas repair including VAT{" "}
                      <ArrowRight size={17} aria-hidden />
                    </Link>
                  </p>
                )}
                {needsConfirmation(c) && (
                  <p>
                    For plumbing between 6 and 7 am,{" "}
                    <Link href="/contact?service=plumbing#request">
                      check the rate with us
                    </Link>
                    .
                  </p>
                )}
                <Link
                  className="gg-text"
                  href={requestPath(job)}
                  aria-label={"Request a visit for " + c.title}
                >
                  Request a visit <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
        <p>
          {prices.note} <Link href="/contact">Check your total with us.</Link>
        </p>
      </section>
      {sections.map((s) => (
        <section key={s.id} className="gg-price-list gg-pair" id={s.id}>
          <h2>{s.title}</h2>
          <dl>
            {s.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <div className="gg-actions">
        <RequestLink label="Request a quote" />
        <Link className="gg-text" href="/contracts">
          Compare home cover
        </Link>
      </div>
    </div>
  );
}
