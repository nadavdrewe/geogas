import Link from "@/components/site/SiteLink";
import Image from "next/image";
import { ArrowRight, BookOpen, Zap } from "lucide-react";
import { portrait } from "@/lib/brandAssets";
import { issues, issuePath, panelArt, type Issue } from "@/lib/comics";
import { requestPath } from "@/components/site/jobs";
import s from "./connections.module.css";

const selections = {
  services: ["garden", "freeze", "match"],
  guides: ["freeze", "midnight", "call"],
  heating: ["freeze"],
};

export function StoryRow({
  selection,
}: {
  selection: keyof typeof selections;
}) {
  const stories = selections[selection].map((art) =>
    issues.find((issue) => issue.art === art)!,
  );
  return (
    <section id="related-comics" className={s.row} data-comic>
      <div className="gg-wrap">
        <div className={s.heading}>
          <h2>
            <Zap fill="currentColor" aria-hidden /> Everyday Heroes
          </h2>
          <Link href="/comics">
            All comics <ArrowRight size={17} />
          </Link>
        </div>
        <div className={s.grid}>
          {stories.map((issue) => (
            <Link
              key={issue.slug}
              className={s.card}
              href={issuePath(issue)}
              prefetch={false}
            >
              <span className={s.art}>
                <Image
                  src={panelArt(issue, issue.cover[2])}
                  width={756}
                  height={504}
                  alt=""
                />
                <Image
                  src={portrait(issue.cover[0])}
                  width={540}
                  height={540}
                  alt=""
                />
              </span>
              <span className={s.copy}>
                <small>
                  Issue {issue.number} · {issue.hero}
                </small>
                <strong>{issue.title}</strong>
                {stories.length === 1 && <span>{issue.blurb}</span>}
                <b>
                  <BookOpen size={16} /> Read comic
                </b>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const topics = {
  plumbing: "Leaking tap or burst pipe?",
  drains: "Blocked indoor drain?",
  "boiler-repair": "Heating playing up?",
};
export function StoryLinks({ issue }: { issue: Issue }) {
  const { hero, job, art } = issue;
  return (
    <div className={s.links}>
      <Link href={"/about#hero-" + art} className={s.profile}>
        <Image src={portrait(issue.cover[0])} width={540} height={540} alt="" />
        <span>
          <small>Behind the comic</small>
          <strong>
            Meet {hero} <ArrowRight size={20} />
          </strong>
        </span>
      </Link>
      {job && (
        <div className={s.help}>
          <strong>{topics[job]}</strong>
          <div>
            <Link href={requestPath(job)}>
              Request a visit <ArrowRight size={16} />
            </Link>
            <Link
              href={
                job === "boiler-repair" ? "/boiler-repair" : "/services#" + job
              }
            >
              {job === "boiler-repair"
                ? "Boiler repairs"
                : job === "drains"
                  ? "Drainage"
                  : "Plumbing"}
            </Link>
            <Link href="/pricing#callout-rates">See rates</Link>
          </div>
        </div>
      )}
    </div>
  );
}
