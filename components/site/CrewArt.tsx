import Image from "next/image";
import { portrait, vanCrew } from "@/lib/brandAssets";

export default function CrewArt({
  engineersOnly = false,
}: {
  engineersOnly?: boolean;
}) {
  const poses = engineersOnly
    ? vanCrew.filter(
        (pose) => pose !== "sophia_normal" && pose !== "mia_normal",
      )
    : vanCrew;
  return (
    <>
      {/* Use native art direction so the preload scanner selects a single
        background. The separately pinned portraits stay pixel-for-pixel intact. */}
      <picture className="gg-skyline">
        <source
          media="(max-width: 800px)"
          type="image/avif"
          srcSet="/geo/hero-westminster-mobile.avif"
        />
        <source
          media="(max-width: 800px)"
          type="image/webp"
          srcSet="/geo/hero-westminster-mobile.webp"
        />
        <source type="image/avif" srcSet="/geo/hero-westminster.avif" />
        <Image
          src="/geo/hero-westminster.webp"
          width={1942}
          height={809}
          loading="eager"
          fetchPriority="high"
          alt=""
        />
      </picture>
      <div
        className="gg-crew"
        role="img"
        aria-label={
          engineersOnly
            ? "Geo Gas engineers James, Geo, Aaron and Matthew"
            : "The six Geo Gas Everyday Heroes in their work shirts and superhero uniforms"
        }
      >
        {poses.map((pose) => (
          <Image
            key={pose}
            data-pose={pose}
            src={portrait(pose)}
            width={540}
            height={540}
            alt=""
            loading="eager"
            fetchPriority="low"
          />
        ))}
      </div>
    </>
  );
}
