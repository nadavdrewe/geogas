import Image from "next/image";
import {
  ClipboardCheck,
  Drill,
  Flame,
  Gauge,
  Heater,
  House,
  Waves,
  Wrench,
  Droplets,
} from "lucide-react";
import { portrait, type Portrait } from "@/lib/brandAssets";
import type { jobs, JobKey } from "./jobs";

type Illustration = (typeof jobs)[JobKey]["art"];
const artwork = {
  "boiler-repair": ["aaron_hero", Wrench],
  "boiler-service": ["james_hero", Gauge],
  "gas-check": ["james_normal", ClipboardCheck],
  "boiler-installation": ["geo_hero", Heater],
  plumbing: ["matthew_normal", Droplets],
  drains: ["matthew_hero", Waves],
  "gas-engineer": ["geo_normal", Flame],
  building: ["aaron_normal", Drill],
  contracts: ["sophia_normal", House],
} satisfies Record<Illustration, [Portrait, typeof Wrench]>;

export default function JobArt({ art }: { art: Illustration }) {
  const [pose, Icon] = artwork[art];
  return (
    <span className="gg-portrait" data-pose={pose} aria-hidden="true">
      <Image src={portrait(pose)} alt="" width={540} height={540} />
      <Icon size={29} strokeWidth={2.3} />
    </span>
  );
}
