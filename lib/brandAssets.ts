export const BRAND_VAN_IMAGE = "/cartoons/van1.jpeg";
export const SECOND_VAN_IMAGE = "/cartoons/van2.jpeg";

// These are the six supplied poses on the sign proof, in left-to-right order.
// Keep each drawing intact. Only the surrounding layout changes across screens.
export const vanCrew = [
  "sophia_normal",
  "james_hero",
  "geo_normal",
  "aaron_hero",
  "matthew_normal",
  "mia_normal",
] as const;

export type Portrait =
  | (typeof vanCrew)[number]
  | "geo_hero"
  | "matthew_hero"
  | "james_normal"
  | "aaron_normal";

export const portrait = (pose: Portrait) => "/geo/crew/" + pose + ".webp";

const staff: Record<string, Portrait> = {
  geo: "geo_hero",
  matthew: "matthew_hero",
  james: "james_hero",
  aaron: "aaron_hero",
  sophia: "sophia_normal",
  mia: "mia_normal",
};

export function profileArt(source: string) {
  const match = /^\/cartoons\/(\w+)_(?:normal|hero)\.jpg$/.exec(source);
  return match && Object.hasOwn(staff, match[1])
    ? portrait(staff[match[1]])
    : source;
}
