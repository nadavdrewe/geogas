import { preload } from "react-dom";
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
  // CSS switches at 800px. Leave room for a scrollbar to change the
  // viewport after the preload scan, so we never fetch both skylines.
  const skyline = { as: "image", fetchPriority: "high" } as const;
  const mobile = { ...skyline, media: "(max-width: 800px)" };
  const desktop = { ...skyline, media: "(min-width: 825px)" };
  preload("/geo/hero-westminster-mobile.webp", mobile);
  preload("/geo/hero-westminster.webp", desktop);

  return (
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
        />
      ))}
    </div>
  );
}
