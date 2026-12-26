"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { issues, issuePath } from "@/lib/comics";
import { Cover, SeriesTitle } from "./Collection";
import s from "./comics.module.css";

export function ComicsFeature({ start = 0 }: { start?: number }) {
  const [active, setActive] = useState(start);
  const featured = issues[active];
  const covers = [-1, 0, 1].map(
    (offset) => issues[(active + offset + issues.length) % issues.length],
  );
  const turn = (step: number) =>
    setActive((n) => (n + step + issues.length) % issues.length);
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
          <div className={s.fan}>
            {covers.map((issue) => (
              <Link
                key={issue.slug}
                href={issuePath(issue)}
                aria-label={`Read ${issue.title}`}
                prefetch={false}
              >
                <Cover issue={issue} />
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
