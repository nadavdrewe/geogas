import Image from "next/image";
import Link from "@/components/site/SiteLink";
import { portrait, type Portrait } from "@/lib/brandAssets";

export type IntroProps = {
  title: string;
  accent: string;
  crumb: string;
  text: string;
  pose: Portrait;
  scene:
    | "workshop"
    | "rooftops"
    | "home"
    | "prices"
    | "guides"
    | "office"
    | "search"
    | "boiler";
};

export default function Intro({
  title,
  accent,
  crumb,
  text,
  pose,
  scene,
}: IntroProps) {
  return (
    <section className="gg-title gg-mast" data-scene={scene}>
      <div className="gg-wrap">
        <div>
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link> / {crumb}
          </nav>
          <h1>
            {title} <span>{accent}</span>
          </h1>
          <p>{text}</p>
        </div>

        <div className="gg-mast-art" data-pose={pose} aria-hidden="true">
          <Image
            src={portrait(pose)}
            width={540}
            height={540}
            alt=""
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
