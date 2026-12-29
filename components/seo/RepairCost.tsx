"use client";

import {
  hourlyBands,
  labour,
  quotedParts,
  formatPence,
} from "@/lib/repairPricing";
import { useId, useState } from "react";
import { Calculator } from "lucide-react";
import Link from "@/components/site/SiteLink";
import type { PricingCategory } from "@/data/siteContent";
import styles from "./repairCost.module.css";

const durations = [60, 75, 90, 105, 120];
export function LabourEstimate({
  bands,
}: {
  bands: NonNullable<ReturnType<typeof hourlyBands>>;
}) {
  const [band, setBand] = useState(0);
  const [minutes, setMinutes] = useState(60);
  const [amount, setAmount] = useState("");
  const helpId = useId();
  const current = bands[band] ?? bands[0];
  const parts = quotedParts(amount);
  const invalid = !!amount.trim() && parts === null;
  const { net, vat, total, combined } = labour(
    current.pence,
    minutes,
    parts ?? 0,
  );
  const cheapest = Math.min(...bands.map((item) => item.pence));
  const compare = bands.find((item) => item.pence === cheapest);
  return (
    <>
      <div className={styles.panel}>
        <div className={styles.fields}>
          <label>
            Time of visit
            <select
              value={band}
              onChange={(e) => setBand(Number(e.target.value))}
            >
              {bands.map(({ period }, i) => (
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
        <label className={styles.parts}>
          Parts including VAT (£, optional)
          <input
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. 45.00"
            value={amount}
            aria-describedby={helpId}
            aria-invalid={invalid}
            onChange={(event) => setAmount(event.currentTarget.value)}
          />
        </label>
        <div className={styles.hint} id={helpId}>
          {invalid
            ? "Enter a price from £0 to £999,999.99, such as 45.50, or clear the box."
            : "Use the parts price from your quote. Leave blank for labour only."}
        </div>
        <div className={styles.total} role="status" aria-atomic="true">
          <Calculator aria-hidden size={26} />
          <div>
            {invalid ? (
              <strong>Check the parts price</strong>
            ) : (
              <>
                <strong>
                  {parts === null
                    ? total + " estimated labour"
                    : combined + " estimated total"}
                </strong>
                <span>
                  Labour {net} + {vat} VAT at 20%
                </span>
                {parts !== null && (
                  <span>Parts {formatPence(parts)} including VAT</span>
                )}
                {compare && current.pence > cheapest && (
                  <span className={styles.comparison}>
                    At {compare.period} you’d pay{" "}
                    {labour(cheapest, minutes, parts ?? 0).combined}
                    {parts === null ? " for labour" : " with parts"} for the
                    same duration.
                  </span>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <p>
        This estimate covers one visit at one rate, plus any parts you enter.
        Ask us to confirm the price if the visit crosses two time bands or
        another visit is needed.
      </p>
    </>
  );
}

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
  const bands = hourlyBands(category, terms);
  const rates = category?.rates ?? [];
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
      {bands && (
        <>
          <dl className={styles.rates} aria-label="Gas and boiler labour rates">
            {rates.map(({ period, price }) => (
              <div key={period}>
                <dt>{period}</dt>
                <dd>{price}</dd>
              </div>
            ))}
          </dl>
          <LabourEstimate bands={bands} />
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
