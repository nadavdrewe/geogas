"use client";

import { useState } from "react";
import { Calculator } from "lucide-react";
import Link from "@/components/site/SiteLink";
import type { PricingCategory } from "@/data/siteContent";
import styles from "./repairCost.module.css";

const durations = [60, 75, 90, 105, 120];
const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export default function RepairCost({
  category,
  terms,
  urgent,
  phone,
  phoneHref,
}: {
  category?: PricingCategory;
  terms: string;
  urgent: boolean;
  phone: string;
  phoneHref: string;
}) {
  const [band, setBand] = useState(0);
  const [minutes, setMinutes] = useState(60);
  const rates = category?.rates ?? [];
  // Only calculate from known hourly rates and billing increments. If editors
  // change the format or terms, keep the published pricing link instead.
  const amounts = rates.map(
    ({ price }) =>
      /^£(\d+(?:\.\d{1,2})?)\s*\+\s*VAT\s*\/\s*hour$/i.exec(price.trim())?.[1],
  );
  const supported =
    amounts.length > 0 &&
    amounts.every(Boolean) &&
    /minimum one hour, then billed in 15-minute intervals/i.test(terms);
  const net = Math.round((Number(amounts[band]) * 100 * minutes) / 60);
  const vat = Math.round(net * 0.2);

  return (
    <section
      id="repair-cost"
      className={"seo-page__card " + styles.card}
      aria-labelledby="cost-heading"
    >
      <h2 id="cost-heading">
        {urgent
          ? "What does an out-of-hours call-out cost?"
          : "How much does a boiler repair visit cost?"}
      </h2>
      <p>{terms}</p>
      {supported && (
        <>
          <dl className={styles.rates} aria-label="Gas and boiler labour rates">
            {rates.map(({ period, price }) => (
              <div key={period}>
                <dt>{period}</dt>
                <dd>{price}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.panel}>
            <div className={styles.fields}>
              <label>
                Time of visit
                <select
                  value={band}
                  onChange={(e) => setBand(Number(e.target.value))}
                >
                  {rates.map(({ period }, i) => (
                    <option key={period} value={i}>
                      {period}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Time on site
                <select
                  value={minutes}
                  onChange={(e) => setMinutes(Number(e.target.value))}
                >
                  {durations.map((m) => (
                    <option key={m} value={m}>
                      {m === 60
                        ? "Up to 1 hour"
                        : m === 120
                          ? "2 hours"
                          : "1 hr " + (m - 60) + " min"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className={styles.total} role="status" aria-atomic="true">
              <Calculator aria-hidden size={26} />
              <div>
                <strong>
                  {pounds.format((net + vat) / 100)} estimated labour
                </strong>
                <span>
                  {pounds.format(net / 100)} + {pounds.format(vat / 100)} VAT at
                  20%
                </span>
              </div>
            </div>
          </div>
          <p>
            This example assumes one hourly rate for the whole visit. The
            estimate excludes parts and return visits. If the job crosses two
            time bands, ask us to confirm the price.
          </p>
        </>
      )}
      <div className={styles.actions}>
        {urgent ? (
          <a href={phoneHref}>Call 24/7 · {phone}</a>
        ) : (
          <Link href="/contact?service=boiler-repair#request">
            Request a boiler repair
          </Link>
        )}
        <Link href="/pricing#callout-rates">All call-out rates</Link>
      </div>
    </section>
  );
}
