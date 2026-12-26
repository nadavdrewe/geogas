"use client";

import Link from "@/components/site/SiteLink";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import SectionLinks from "@/components/layout/SectionLinks";

type Topic = {
  title: string;
  description: string;
  pages: { slug: string; linkTitle: string }[];
};

// Common customer terms that don't appear in the published link titles.
const aliases: Record<string, string> = {
  "gas-supplier-london":
    "who supplies my gas energy bills meter MPRN postcode moving home tariff",
  "boiler-not-heating-water": "no hot water cold water",
  "radiators-not-heating-up": "cold radiators no heating",
  "landlord-gas-safety-certificate": "cp12 cp 12 landlord checks",
  "boiler-keeps-losing-pressure": "low pressure drop",
  "boiler-leaking-water": "dripping leak",
  "boiler-not-igniting": "won't start fire up",
  "boiler-making-noise": "loud noisy banging whistling",
  "boiler-service": "annual servicing",
};

export default function GuideIndex({ sections }: { sections: Topic[] }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  // Store the filter on this history entry only. A new visit starts unfiltered.
  useEffect(() => {
    function restoreQuery() {
      const saved = window.history.state?.guideFilter;
      setQuery(typeof saved === "string" ? saved : "");
    }
    restoreQuery();
    window.addEventListener("popstate", restoreQuery);
    return () => window.removeEventListener("popstate", restoreQuery);
  }, []);

  function filterGuides(value: string) {
    setQuery(value);
    window.history.replaceState(
      { ...window.history.state, guideFilter: value },
      "",
    );
  }

  const terms = query.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const matches = sections
    .map(({ title, description, pages }, index) => ({
      title,
      description,
      id: "guide-category-" + (index + 1),
      pages: pages.filter(({ linkTitle, slug }) => {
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
    <div className="container gg-guide-index">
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
        <Link href="/gas-engineer-london" className="gg-text">
          London call-out rates <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <p role="status">
        {query.trim() &&
          (count
            ? count + (count === 1 ? " guide found" : " guides found")
            : "No guides found. Try a shorter search or clear the search to browse all topics.")}
      </p>
      {matches.length > 1 && (
        <SectionLinks
          label="Browse guide topics"
          links={matches.map(({ id, title }) => ({
            href: "#" + id,
            label: title,
          }))}
        />
      )}
      <div className="seo-page__stack">
        {matches.map(({ title, description, pages, id }) => (
          <section key={id} id={id} className="seo-page__card">
            <h2>{title}</h2>
            <p>{description}</p>
            <div className="seo-page__links-grid">
              {pages.map(({ slug, linkTitle }) => (
                <Link key={slug} href={`/${slug}`} className="seo-page__link">
                  <span>
                    {linkTitle.charAt(0).toUpperCase() + linkTitle.slice(1)}
                  </span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
