import Image from "next/image";

import { Zap } from "lucide-react";
import { portrait } from "@/lib/brandAssets";
import { panelArt, type Issue } from "@/lib/comics";
import s from "./comics.module.css";

export function Cover({ issue }: { issue: Issue }) {
  const [pose, side, number] = issue.cover;
  return (
    <span className={s.cover} data-issue={issue.art} data-side={side}>
      <Image
        className={s.plate}
        src={panelArt(issue, number)}
        alt=""
        width={756}
        height={504}
      />
      <span className={s.tag}>
        <Zap size={16} fill="currentColor" aria-hidden /> Issue {issue.number}
      </span>
      <Image
        className={s.lead}
        src={portrait(pose)}
        alt=""
        width={540}
        height={540}
      />
      <span className={s.coverName}>{issue.title}</span>
    </span>
  );
}

export function SeriesTitle({ main = false }: { main?: boolean }) {
  const Title = main ? "h1" : "h2";
  return (
    <div className={s.brand}>
      <span className={s.imprint}>
        <Zap size={15} fill="currentColor" aria-hidden /> Geo Gas Comics
      </span>
      <Title>
        Everyday <em>Heroes</em>
      </Title>
    </div>
  );
}
