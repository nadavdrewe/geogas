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
          fetchPriority="high"
        />
      ))}
    </div>
  );
}
