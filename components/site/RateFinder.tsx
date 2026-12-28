"use client";

import { useHistoryFilter } from "./useHistoryFilter";
import Link from "@/components/site/SiteLink";
import {
  ArrowRight,
  Clock3,
  Droplets,
  Flame,
  Waves,
  Wrench,
} from "lucide-react";
import type { PricingCategory } from "@/data/siteContent";
import { needsConfirmation } from "@/lib/pricingHours";
import { requestPath } from "./jobs";

export function trade(title: string) {
  if (/gas|boiler/i.test(title))
    return { label: "Gas & boilers", Icon: Flame, job: "gas-engineer" };
  if (/plumbing/i.test(title))
    return { label: title, Icon: Droplets, job: "plumbing" };
  if (/drains/i.test(title))
    return { label: title, Icon: Waves, job: "drains" };
  return { label: title, Icon: Wrench, job: "" };
}

export default function RateFinder({
  categories,
  london = false,
}: {
  london?: boolean;
  categories: PricingCategory[];
}) {
  const [selected, setSelected] = useHistoryFilter("rateTrade");
  const category =
    categories.find((item) => item.title === selected) ?? categories[0];
  if (!category) return null;
  const current = trade(category.title);
  return (
    <div className="gg-rate-finder">
      <div role="group" aria-label="Choose a trade" className="gg-trades">
        {categories.map((item) => {
          const { title } = item;
          const { label, Icon } = trade(title);
          return (
            <button
              key={title}
              type="button"
              aria-pressed={category === item}
              onClick={() => setSelected(title)}
            >
              <Icon aria-hidden="true" size={19} />
              {label}
            </button>
          );
        })}
      </div>
      <div className="gg-rates" aria-live="polite" aria-atomic="true">
        <div className="gg-rate-key">
          <Clock3 size={16} aria-hidden="true" />
          Time of visit <span>Hourly rate</span>
        </div>
        <dl aria-label={current.label}>
          {category.rates.map(({ period, price }) => (
            <div key={period}>
              <dt>{period}</dt>
              <dd>{price}</dd>
            </div>
          ))}
          {needsConfirmation(category) && (
            <div>
              <dt>6am - 7am</dt>
              <dd>
                <Link href={requestPath("plumbing")}>Check with us</Link>
              </dd>
            </div>
          )}
        </dl>
        <Link
          href={requestPath(
            london && current.job === "gas-engineer"
              ? "gas-engineer-london"
              : current.job,
          )}
          className="gg-text"
        >
          Request a visit <ArrowRight size={17} />
        </Link>
      </div>
    </div>
  );
}
