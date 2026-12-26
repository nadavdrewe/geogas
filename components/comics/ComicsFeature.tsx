"use client";

import { useEffect, useRef, useState } from "react";
import { useHistoryFilter } from "@/components/site/useHistoryFilter";
import Link from "@/components/site/SiteLink";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { issues, issuePath } from "@/lib/comics";
import { Cover, SeriesTitle } from "./Collection";
import s from "./comics.module.css";

export function ComicsFeature({ start = 0 }: { start?: number }) {
  const [slug, setSlug] = useHistoryFilter("featuredComic");
  const saved = issues.findIndex((issue) => issue.slug === slug);
  const active = saved < 0 ? start : saved;
  const fan = useRef<HTMLDivElement>(null);
  const [showArt, setShowArt] = useState(false);

  // Keep cover links in the initial HTML, but leave bandwidth for navigation
  // until the reader approaches the strip. The fan has a fixed aspect ratio.
  useEffect(() => {
    const element = fan.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setShowArt(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShowArt(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const featured = issues[active];
  const covers = [-1, 0, 1].map(
    (offset) => issues[(active + offset + issues.length) % issues.length],
  );
  const turn = (step: number) =>
    setSlug(issues[(active + step + issues.length) % issues.length].slug);
  return (
    <section className={s.feature} id="home-story" data-comic>
      <div className={s.featureBody}>
        <div>
          <SeriesTitle />
          <p aria-live="polite" aria-atomic="true">
            <span className="visually-hidden">{featured.title} </span>
            {featured.blurb}
          </p>
          <div className={s.actions}>
            <Link className={s.cta} href={issuePath(featured)}>
              <BookOpen size={19} /> Read issue {featured.number}
            </Link>
            <Link href="/comics">
              All {issues.length} comics <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div>
          <div ref={fan} className={s.fan} onFocus={() => setShowArt(true)}>
            {covers.map((issue) => (
              <Link
                key={issue.slug}
                href={issuePath(issue)}
                aria-label={
                  showArt
                    ? undefined
                    : `Read issue ${issue.number} ${issue.title}`
                }
                prefetch={false}
              >
                {showArt ? (
                  <Cover issue={issue} />
                ) : (
                  <noscript>
                    <Cover issue={issue} />
                  </noscript>
                )}
              </Link>
            ))}
          </div>
          <div className={s.switcher}>
            <button
              type="button"
              onClick={() => turn(-1)}
              aria-label="Previous cover"
            >
              <ArrowLeft size={19} />
            </button>
            <span>
              {featured.number} / {String(issues.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => turn(1)}
              aria-label="Next cover"
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
