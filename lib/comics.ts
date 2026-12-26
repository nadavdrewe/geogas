import type { Portrait } from "./brandAssets";

type Engineer = "Aaron" | "Matthew" | "Geo" | "James";
type EngineerPose = Extract<Portrait, `${Lowercase<Engineer>}_${string}`>;

type Side = "left" | "right";
type Corner = "tl" | "tr" | "bl" | "br";
type Panel = {
  scene: string;
  caption?: [string, Corner];
  sound?: [string, Corner];
  speaker?: [EngineerPose, Side, string];
};

export type Issue = {
  slug: string;
  number: string;
  title: string;
  blurb: string;
  hero: Engineer;
  job: "plumbing" | "boiler-repair" | "drains" | null;
  art: string;
  cover: [EngineerPose, Side, number];
  panels: [Panel, Panel, Panel, Panel];
};

export const issues: Issue[] = [
  {
    slug: "garden-geyser",
    number: "01",
    title: "Garden Geyser!",
    blurb:
      "A pipe bursts at a birthday party. Aaron can save the garden, but can he save the cake?",
    hero: "Aaron",
    job: "plumbing",
    art: "garden",
    cover: ["aaron_hero", "right", 1],
    panels: [
      {
        scene: "A burst garden pipe fires a red watering can over the bunting.",
        caption: ["A burst pipe crashes the party.", "bl"],
        sound: ["WHOOSH!", "tr"],
      },
      {
        scene:
          "Aaron looks up. The watering can is heading straight for the pink cake.",
        speaker: ["aaron_hero", "right", "Mind the cake!"],
      },
      {
        scene: "The cracked pipe and a new brass joint lie in Aaron’s toolbox.",
        caption: ["Aaron swaps the split pipe and checks for leaks.", "tl"],
        sound: ["CLINK!", "br"],
      },
      {
        scene: "The red watering can lands in the icing, scattering cherries.",
        speaker: ["aaron_normal", "right", "Extra sprinkles?"],
      },
    ],
  },
  {
    slug: "duck-on-the-loose",
    number: "02",
    title: "Duck on the Loose!",
    blurb:
      "A rubber duck makes a break for the landing. Matthew follows his tiny wake to the source of a bathroom flood.",
    hero: "Matthew",
    job: "plumbing",
    art: "duck",
    cover: ["matthew_normal", "left", 1],
    panels: [
      {
        scene: "Ducky rides a wave over the edge of the bath.",
        caption: [
          "The taps are off. Where’s all this water coming from?",
          "tl",
        ],
        sound: ["SPLASH!", "bl"],
      },
      {
        scene:
          "Matthew spots Ducky bobbing in a stream under the bathroom door.",
        speaker: [
          "matthew_normal",
          "left",
          "All right, Ducky. Show me where it started.",
        ],
      },
      {
        scene: "The yellow duck faces a drip under the basin.",
        caption: ["Under the basin. Right by the leaking joint.", "tr"],
        sound: ["QUACK!", "bl"],
      },
      {
        scene:
          "Beside the dry towels, Ducky sports a detective’s hat and magnifying glass.",
        speaker: [
          "matthew_normal",
          "right",
          "Leak fixed. Good work, Detective!",
        ],
      },
    ],
  },
  {
    slug: "the-big-freeze",
    number: "03",
    title: "The Big Freeze!",
    blurb:
      "The heating’s off and someone has lent the radiator a woolly hat. Geo listens for the one sound missing from the kitchen.",
    hero: "Geo",
    job: "boiler-repair",
    art: "freeze",
    cover: ["geo_hero", "left", 1],
    panels: [
      {
        scene: "The boiler light is red. A bobble hat sits on an icy radiator.",
        caption: ["The coldest kitchen in London.", "tl"],
        sound: ["BRRR!", "bl"],
      },
      {
        scene:
          "Geo arrives at a snowy front door to investigate the silent boiler.",
        speaker: [
          "geo_normal",
          "left",
          "Too quiet. Where’s the hum of the pump?",
        ],
      },
      {
        scene: "A new pump gleams inside the boiler as the flame lights.",
        caption: ["Geo replaces the faulty pump and tests the heating.", "tl"],
        sound: ["HMMM…", "bl"],
      },
      {
        scene: "Two matching red hats hang above the warm radiator.",
        speaker: ["geo_hero", "left", "Now which hat was mine?"],
      },
    ],
  },
  {
    slug: "extra-time",
    number: "04",
    title: "Extra Time!",
    blurb:
      "A striker washes his boots and the sink stops draining. James spots a clue that belongs on the pitch.",
    hero: "James",
    job: "drains",
    art: "match",
    cover: ["james_hero", "left", 1],
    panels: [
      {
        scene: "A muddy football boot floats in a full utility sink.",
        caption: ["The night before the cup final.", "tl"],
        sound: ["GLOOP!", "bl"],
      },
      {
        scene:
          "A torch picks out clumps of mud around the waste pipe below the sink.",
        speaker: ["james_normal", "left", "How much pitch did you bring home?"],
      },
      {
        scene: "Clear water swirls down the shiny plughole.",
        caption: ["James clears the mud from the trap. The sink drains.", "tr"],
        sound: ["GLUG!", "bl"],
      },
      {
        scene:
          "James celebrates as the pair of boots makes it back to the pitch.",
        speaker: ["james_hero", "right", "Boots two, mud nil!"],
      },
    ],
  },
  {
    slug: "the-midnight-drip",
    number: "05",
    title: "The Midnight Drip",
    blurb:
      "A toy yacht sets sail at midnight. Matthew finds two things afloat in the house, and only one of them is doing its job.",
    hero: "Matthew",
    job: "plumbing",
    art: "midnight",
    cover: ["matthew_hero", "right", 1],
    panels: [
      {
        scene: "A toy boat rocks in a bucket beneath a ceiling drip.",
        caption: ["Midnight. A distress call from the landing.", "bl"],
        sound: ["PLOP!", "tr"],
      },
      {
        scene:
          "Matthew spots a loft tank spilling over the rim. Its orange float is already up.",
        speaker: ["matthew_normal", "left", "The tank won’t stop filling!"],
      },
      {
        scene:
          "The new brass valve shuts as the orange ball rises. The water stops below the rim.",
        caption: ["Matthew fits a new float valve and tests it.", "br"],
        sound: ["CLICK!", "tl"],
      },
      {
        scene: "At sunrise the little red boat is back on a dry windowsill.",
        speaker: [
          "matthew_hero",
          "left",
          "Sorry, Captain. We’ve run out of sea.",
        ],
      },
    ],
  },
  {
    slug: "one-vital-call",
    number: "06",
    title: "One Vital Call",
    blurb:
      "A family smells gas on the school run. James explains who to call first and when he can come to repair the pipe.",
    hero: "James",
    job: null,
    art: "call",
    cover: ["james_normal", "left", 2],
    panels: [
      {
        scene: "A red front door stands open. The family has left the hallway.",
        caption: ["They smell gas and go straight outside.", "bl"],
      },
      {
        scene:
          "James describes the family’s call from outside. Yellow wellies wait on the step.",
        speaker: [
          "james_normal",
          "left",
          "They call the National Gas Emergency Service straight away.",
        ],
      },
      {
        scene: "A red telephone receiver appears against a golden burst.",
        caption: ["The emergency engineer makes it safe.", "bl"],
        sound: ["0800 111 999", "tl"],
      },
      {
        scene:
          "James returns for the repair after the emergency visit. The yellow wellies are back inside.",
        speaker: [
          "james_normal",
          "right",
          "Once it was safe, I came to repair and test the pipe.",
        ],
      },
    ],
  },
];

export function panelArt(issue: Issue, panel: number) {
  return `/geo/comics/${issue.art}-${panel}.webp`;
}

export function coverArt(issue: Issue) {
  return `/geo/comics/covers/${issue.art}-${issue.cover[2]}.webp`;
}

export function issuePath(issue: Issue) {
  return "/comics/" + issue.slug;
}
