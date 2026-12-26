import {StoryLinks} from "@/components/comics/Connections";
import Link from "@/components/site/SiteLink";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, LibraryBig } from "lucide-react";
import { issues, issuePath } from "@/lib/comics";
import Reader from "@/components/comics/Reader";
import { comicMetadata } from "../metadata";
import s from "@/components/comics/comics.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return issues.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const issue = issues.find((i) => i.slug === slug);
  if (!issue) notFound();
  return comicMetadata(issue);
}

export default async function IssuePage({ params }: Props) {
  const { slug } = await params;
  const index = issues.findIndex((i) => i.slug === slug);
  if (index === -1) notFound();
  const issue = issues[index];
  const previous = issues[index - 1];
  const next = issues[index + 1];
  return (
    <article className={s.reader} data-comic data-issue={issue.art}>
      <div className={s.paper}>
        <Reader key={slug} issue={issue} />
        {issue.art === "call" && (
          <aside className={s.emergency}>
            <strong>
              Smell gas? Call the National Gas Emergency Service immediately on{" "}
              <a href="tel:0800111999">0800 111 999</a>.
            </strong>
            <a href="https://www.sgn.co.uk/smellgas">
              Read SGN’s gas emergency advice
            </a>
          </aside>
        )}
        <nav className={s.turn} aria-label="More issues">
          {previous && (
            <Link href={issuePath(previous)}>
              <ArrowLeft size={19} /> Previous issue
            </Link>
          )}
          <Link href="/comics">
            <LibraryBig size={19} /> All comics
          </Link>
          {next && (
            <Link href={issuePath(next)}>
              Next issue <ArrowRight size={19} />
            </Link>
          )}
        </nav>
        <details className={s.transcript}>
          <summary>Read as text</summary>
          <ol>
            {issue.panels.map(({ scene, sound, caption, speaker }, i) => (
              <li key={i}>
                {scene} {sound?.[0]} {caption?.[0]}{" "}
                {speaker && <q>{speaker[2]}</q>}
              </li>
            ))}
          </ol>
        </details>
        <StoryLinks issue={issue}/>
      </div>
    </article>
  );
}
