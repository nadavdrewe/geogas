const repairHint =
  "What’s gone wrong? Include the boiler make and fault code if you know them.";
const gasHint =
  "Which appliance or pipe needs attention, and what have you noticed?";
const coverHint = "Which parts of your home would you like to cover?";

export const jobs = {
  "boiler-repair": {
    label: "Boiler repair",
    art: "boiler-repair",
    prompt: repairHint,
  },
  "boiler-service": {
    label: "Boiler service",
    art: "boiler-service",
    prompt:
      "When was the boiler last serviced? Include the make if you know it.",
  },
  "boiler-installation": {
    label: "Boiler installation",
    art: "boiler-installation",
    prompt: "Are you replacing a boiler or fitting one in a new location?",
  },
  "landlord-gas-safety-certificate": {
    label: "Landlord gas safety check (CP12)",
    art: "gas-check",
    prompt:
      "How many appliances need checking? Include the renewal date if you know it.",
  },
  "gas-safety-certificate": {
    label: "Gas safety check",
    art: "gas-check",
    prompt: "Which appliances need checking and when is the check due?",
  },
  "gas-engineer": {
    label: "Gas engineer visit",
    art: "gas-engineer",
    prompt: gasHint,
  },
  "gas-engineer-london": {
    label: "Gas engineer visit in London",
    art: "gas-engineer",
    prompt:
      "Which appliance or pipe needs attention? If an engineer has visited, what does the notice say?",
  },
  "emergency-boiler-repair": {
    label: "Urgent boiler repair",
    art: "boiler-repair",
    prompt: repairHint,
  },
  plumbing: {
    label: "Plumbing",
    art: "plumbing",
    prompt:
      "Where’s the problem? Tell us which tap, pipe or fitting needs attention.",
  },
  drains: {
    label: "Drainage",
    art: "drains",
    prompt:
      "Which drain is affected? Tell us if water is draining slowly or backing up.",
  },
  building: {
    label: "Building works and carpentry",
    art: "building",
    prompt: "What would you like repaired, fitted or built?",
  },
  contracts: { label: "Home cover", art: "contracts", prompt: coverHint },
  "geo-starter": {
    label: "GEO Starter",
    art: "contracts",
    prompt: "What would you like to know about GEO Starter cover?",
  },
  "geo-complete": {
    label: "GEO Complete",
    art: "contracts",
    prompt: "What would you like to know about GEO Complete cover?",
  },
} as const;

export type JobKey = keyof typeof jobs;

export function isJob(key: string): key is JobKey {
  return Object.hasOwn(jobs, key);
}

export const requestPath = (key: string) =>
  isJob(key) ? "/contact?service=" + key + "#request" : "/contact#request";

export const isCover = (key: string) =>
  key === "contracts" || key === "geo-starter" || key === "geo-complete";

export function coverRequestPath(name: string) {
  const key = name.trim().toLowerCase().replace(/\s+/g, "-");
  return requestPath(isCover(key) ? key : "contracts");
}
