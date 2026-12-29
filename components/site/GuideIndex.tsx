"use client";

import { repairCalculator } from "@/lib/repairSearch";
import EmergencyNotice from "@/components/site/EmergencyNotice";
import type { ReactNode } from "react";
import { gasEnquiry } from "@/lib/gasEnquiry";
import { gasEmergency } from "@/lib/gasEmergency";
import Link from "@/components/site/SiteLink";
import { useRef } from "react";
import { useHistoryFilter } from "./useHistoryFilter";
import { ArrowRight, Search, X } from "lucide-react";
import SectionLinks from "@/components/layout/SectionLinks";

type Topic = {
  title: string;
  description: string;
  pages: { slug: string; linkTitle: string }[];
};

// Common customer terms that don't appear in the published link titles.
const aliases: Record<string, string> = {
  "gas-engineer-london":
    "gas engineers pipe pipework pipes appliances repair costs prices rates call out estimate calculator parts and labour quote vat",
  "thermostatic-radiator-valve": "trv trvs valve head price cost replacement",
  "pressure-relief-valve": "boiler prv discharge price cost replacement",
  "boiler-expansion-vessel": "price cost replacement",
  "boiler-diverter-valve": "price cost replacement",
  "boiler-thermostat": "room thermostat price cost replacement",
  "gas-engineer": "gas engineers repairs",
  "boiler-repair": "boiler repairs",
  "emergency-boiler-repair": "urgent boiler repairs",
  "gas-supplier-london":
    "who supplies my gas energy bills meter MPRN postcode moving home tariff communal heating flat rent serial number handover sheet moving day compare gas tariffs calculator unit rate standing charge",
  "boiler-not-heating-water": "no hot water cold water",
  "radiators-not-heating-up": "cold radiators no heating",
  "landlord-gas-safety-certificate": "cp12 cp 12 landlord checks",
  "boiler-keeps-losing-pressure": "low pressure drop",
  "boiler-leaking-water": "dripping leak",
  "boiler-not-igniting": "won't start fire up",
  "boiler-making-noise": "loud noisy banging whistling",
  "boiler-service": "annual servicing",
};

export default function GuideIndex({
  sections,
  children,
}: {
  sections: Topic[];
  children?: ReactNode;
}) {
  const [query, filterGuides] = useHistoryFilter("guideFilter");
  const input = useRef<HTMLInputElement>(null);

  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const filtering = !!query.trim();
  const hazard = gasEmergency(query);
  const enquiry = hazard ? undefined : gasEnquiry(query);
  const calculator = hazard || enquiry ? undefined : repairCalculator(query);
  const matches = hazard
    ? []
    : sections
        .map(({ title, description, pages }, index) => ({
          title,
          description,
          id: "guide-category-" + (index + 1),
          pages: pages.filter(({ linkTitle, slug }) => {
            if (enquiry === "meter") return slug === "gas-supplier-london";
            if (enquiry === "follow-up") return slug === "gas-engineer-london";
            if (calculator) return slug === calculator.slug;
            const topic = Object.keys(aliases).find(
              (key) => slug === key || slug.startsWith(key + "-"),
            );
            const words = [title, linkTitle, slug, topic && aliases[topic]]
              .join(" ")
              .toLowerCase();
            return terms.every((term) => words.includes(term));
          }),
        }))
        .filter((section) => section.pages.length);
  const count = matches.reduce((n, topic) => n + topic.pages.length, 0);

  return (
    <div className="container gg-guide-index" data-filtering={filtering}>
      <div className="gg-guide-tools">
        <div role="search">
          <label htmlFor="guide-search">Find a guide</label>
          <div className="gg-guide-field">
            <Search size={21} aria-hidden="true" />
            <input
              id="guide-search"
              type="text"
              autoComplete="off"
              maxLength={100}
              ref={input}
              placeholder="Try pressure or Camden"
              value={query}
              onChange={(e) => filterGuides(e.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear guide search"
                onClick={() => {
                  filterGuides("");
                  input.current?.focus();
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        {!filtering && (
          <Link href="/gas-engineer-london#home-pricing" className="gg-text">
            London call-out rates <ArrowRight size={18} aria-hidden="true" />
          </Link>
        )}
      </div>
      {hazard ? (
        <EmergencyNotice />
      ) : (
        <p role="status">
          {query.trim() &&
            (count
              ? count + (count === 1 ? " result found" : " results found")
              : "No results found. Try a shorter search or clear the search to browse all topics.")}
        </p>
      )}
      {!filtering && matches.length > 1 && (
        <SectionLinks
          label="Browse guide topics"
          links={matches.map(({ id, title }) => ({
            href: "#" + id,
            label: title,
          }))}
        />
      )}
      <div className="seo-page__stack">
        {matches.map(({ title, description, pages, id }) =>
          !filtering && pages.some(({ slug }) => slug === "comics") ? (
            <div id={id} key={id}>
              {children}
            </div>
          ) : (
            <section key={id} id={id} className="seo-page__card">
              {(!filtering || matches.length > 1) && <h2>{title}</h2>}
              {!filtering && <p>{description}</p>}
              <div className="seo-page__links-grid">
                {pages.map(({ slug, linkTitle }) => (
                  <Link
                    key={slug}
                    href={
                      enquiry === "follow-up"
                        ? "/gas-engineer-london#gas-turned-off"
                        : "/" + slug + (calculator?.anchor ?? "")
                    }
                    className="seo-page__link"
                  >
                    <span>
                      {enquiry === "follow-up"
                        ? "After an engineer has turned off your gas"
                        : enquiry === "meter"
                          ? "Gas meter problems and how to find your supplier"
                          : (calculator?.title ??
                            linkTitle.charAt(0).toUpperCase() +
                              linkTitle.slice(1))}
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>
          ),
        )}
      </div>
    </div>
  );
}
