"use client";
import { useState } from "react";
import Link from "@/components/site/SiteLink";
import { ArrowRight, LibraryBig } from "lucide-react";
import { issues, issuePath } from "@/lib/comics";
import { SeriesTitle, Cover } from "./Collection";
import s from "./comics.module.css";
const filters = [
  ["all", "All issues"],
  ["plumbing", "Plumbing"],
  ["boiler-repair", "Heating"],
  ["drains", "Drains"],
  [null, "Gas safety"],
] as const;
export function Bookshelf() {
  const [topic, setTopic] = useState<(typeof filters)[number][0]>("all");
  const visible = issues.filter(
    (issue) => topic === "all" || issue.job === topic,
  );
  return (
    <section className={s.shelf} data-comic>
      <div className={s.libraryHead}>
        <SeriesTitle main />
        <span aria-live="polite" aria-atomic="true">
          <LibraryBig size={22} aria-hidden /> {visible.length}{" "}
          {visible.length === 1 ? "issue" : "issues"}
        </span>
      </div>
      <div
        role="group"
        aria-label="Filter comics by topic"
        className={s.filters}
      >
        {filters.map(([key, label]) => (
          <button
            key={label}
            type="button"
            aria-pressed={topic === key}
            onClick={() => setTopic(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <ol className={s.books}>
        {visible.map((issue) => (
          <li key={issue.slug}>
            <Link href={issuePath(issue)} prefetch={false}>
              <Cover issue={issue} />
              <span className={s.read}>
                Read issue <ArrowRight size={19} />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
