import { partQuote } from "./partQuotes";
import problem from "@/content/defaults/problem.json";
import part from "@/content/defaults/part_guide.json";
import initial from "@/content/problems/boiler-pressure-dropping.json";
import repeated from "@/content/problems/boiler-keeps-losing-pressure.json";
import type { ProblemPage, PartGuidePage } from "./types";

type Questions = [string, string][];
const questions: Record<string, Questions> = {
  "boiler-pressure-dropping": [
    [
      "What details help with a first low pressure warning?",
      "Give the boiler make, any code on the display and when you noticed it. Mention recent work on radiators or pipes, even if the heating worked afterwards.",
    ],
    [
      "What if I can’t see any water?",
      "Tell the engineer that too. A pressure reading alone cannot identify where the problem is. You do not need to find a leak before calling.",
    ],
    [
      "Should I request a service or a repair?",
      "Choose a repair for an active pressure fault. Tell the office separately if your annual service is due so they can discuss both jobs.",
    ],
  ],
  "boiler-keeps-losing-pressure": [
    [
      "Why does the time between warnings matter?",
      "It helps the engineer understand whether the pressure is falling gradually or changing during a heating cycle. An approximate timeline is fine.",
    ],
    [
      "What if a part was recently replaced?",
      "Contact the original installer or repairer with the date and job reference. Ask what follow-up work is covered before paying for another visit.",
    ],
    [
      "Can I book without the previous job sheet?",
      "Yes. Say what you remember about the last repair, how long the boiler worked afterwards and whether the same warning returned.",
    ],
  ],
  "boiler-leaking-water": [
    [
      "What if the drip stopped before the visit?",
      "Tell the team where you saw water and when it appeared. An existing photo can help explain an intermittent drip.",
    ],
    [
      "What should I tell the office if water has reached another flat?",
      "Tell the team straight away which homes are affected and who can provide access. Notify the building manager or landlord as well.",
    ],
    [
      "How do I choose between plumbing and boiler repair?",
      "If the water came from the boiler, choose boiler repair. For a separate tap or waste pipe, choose plumbing. If the source is unclear, describe where you first saw water.",
    ],
  ],
  "boiler-making-noise": [
    [
      "How do I describe an intermittent noise?",
      "Say whether it sounded like knocking, vibrating or whistling, how long it lasted and where it was loudest. No technical terms are needed.",
    ],
    [
      "Do I need to make the noise happen again?",
      "No. Describe what was happening at the time. If you already have a recording, mention it when you call.",
    ],
    [
      "Will the engineer need access to other rooms?",
      "They may need to check pipework or radiators as well as the boiler. Let the office know if part of the property is locked or managed separately.",
    ],
  ],
  "boiler-not-heating-water": [
    [
      "What if the shower is cold but the taps are hot?",
      "Mention which outlets still have hot water. This helps the team decide whether to arrange a plumbing visit or a boiler repair.",
    ],
    [
      "What if heating still works throughout the flat?",
      "Say that you have heating but no hot water, and whether all taps are affected. Tell us if you have a separate hot water cylinder.",
    ],
    [
      "What if the building provides hot water?",
      "Ask the building manager who maintains the shared system. They may already have a contractor attending or a building-wide fault report.",
    ],
  ],
  "boiler-not-igniting": [
    [
      "Can I book if I don’t know the fault code?",
      "Yes. Give the make if known, when the boiler last worked and whether heating, hot water or both have stopped.",
    ],
    [
      "What if a previous engineer left a warning notice?",
      "Have the notice to hand when you call. Read out what it says about the appliance, the supply and who should carry out any further work.",
    ],
    [
      "Does an ignition fault mean I need a replacement boiler?",
      "The symptom alone cannot settle that. Ask for a breakdown diagnosis and a repair cost before comparing it with a replacement.",
    ],
  ],
  "boiler-reset-button-not-working": [
    [
      "What if the same code comes back?",
      "Report the exact code and how long the boiler ran before it returned. The engineer can use that history when tracing the fault.",
    ],
    [
      "Which details identify my boiler?",
      "The make and model may be on your service record or manual. You can still request a repair if you do not have the paperwork.",
    ],
    [
      "Which visit should I choose for a recurring lockout?",
      "Choose boiler repair and mention the lockout. If heating or hot water has stopped and you need urgent help, call the team to check availability.",
    ],
  ],
  "radiators-not-heating-up": [
    [
      "What if only one radiator stays cold?",
      "Name the room and tell us which nearby rooms still heat up. Mention any recent radiator or valve work.",
    ],
    [
      "What if the radiators only heat up at unexpected times?",
      "Tell the engineer which times you expect the heating to run and when it actually comes on. Mention any recent change to a timer or thermostat.",
    ],
    [
      "Can I arrange a visit for a flat with shared heating?",
      "Ask the managing agent which parts of the system are your responsibility. If you need a private repair, tell us what the building engineer has already checked.",
    ],
  ],
  "boiler-diverter-valve": [
    [
      "Do I have a combi boiler or a hot water cylinder?",
      "A combi heats tap water on demand. If you have a separate hot water cylinder, tell the engineer before booking. The controls and valves may be different.",
    ],
    [
      "Why do I only get hot water when the heating is on?",
      "On a combi, that pattern can point to a diverter valve problem. It takes an engineer to confirm the cause. Mention whether the problem affects every tap or just one.",
    ],
    [
      "Should I order a diverter valve before the visit?",
      "Wait for the engineer to identify the fault and confirm which part fits your model. Check who will supply it and what happens if a second visit is needed.",
    ],
  ],
  "boiler-expansion-vessel": [
    [
      "Which pressure readings should I report?",
      "If you have already seen the readings, give the engineer the figures when the system was cold and when it was hot. Include any warning code. Leave the boiler casing closed.",
    ],
    [
      "Can a pressure drop alone identify a failed vessel?",
      "No. The timing helps the engineer. Say whether the pressure fell slowly over several days or rose sharply as the heating warmed up and then fell again.",
    ],
    [
      "What if an engineer has already recharged the vessel?",
      "Have the date and job sheet ready. Tell the engineer how long the pressure stayed steady and whether any other components were replaced.",
    ],
  ],
  "pressure-relief-valve": [
    [
      "What does PRV mean on my boiler report?",
      "On a heating repair report it can mean pressure relief valve. The same initials can also refer to a pressure reducing valve. Ask which valve the engineer means before comparing prices.",
    ],
    [
      "Does water from an outside pipe mean the PRV has failed?",
      "That alone cannot identify the pipe or the fault. Tell the engineer where you noticed the water and when. Keep clear of the outlet and never block it.",
    ],
    [
      "Why is the boiler losing pressure again after a repair?",
      "Ask the engineer to check what caused the pressure change as well as the valve. Share the earlier invoice and any pressure readings you already have.",
    ],
  ],
  "thermostatic-radiator-valve": [
    [
      "What does TRV mean?",
      "A thermostatic radiator valve controls the flow of hot water through one radiator as the room temperature changes. A cool radiator in a warm room can be normal.",
    ],
    [
      "What if several radiators are cold?",
      "List the affected rooms and say whether the hot taps still work. If the whole flat is cold, the engineer will need to consider more than one radiator valve.",
    ],
    [
      "Who should I call about a radiator on a communal system?",
      "Start with the managing agent. Check who can authorise the work and arrange any access to shared equipment before booking a private visit.",
    ],
  ],
  "boiler-thermostat": [
    [
      "Which temperature should I tell the engineer?",
      "Tell us the room temperature shown on the control, the target you set and the time the heating should have come on. Say which display you are reading.",
    ],
    [
      "What if the heating works from the wall but not the app?",
      "Mention which control still works and whether the trouble started after a change of phone, router or account. Keep passwords and access codes private.",
    ],
    [
      "What if the heating comes on at the wrong time?",
      "Give an example of the scheduled time and the actual time. Tell us if weekdays and weekends behave differently and whether hot water follows the expected schedule.",
    ],
  ],
  "gas-pressure-regulator": [
    [
      "Is this the same as a low pressure warning on the boiler?",
      "A warning about heating water pressure alone does not identify a gas regulator fault. Tell the engineer the wording on the display or the visit report.",
    ],
    [
      "Does Geo Gas need to visit if the network is already attending?",
      "Check the network’s report first. If it lists separate work for a Gas Safe registered engineer, share that wording with the team before arranging a visit.",
    ],
    [
      "What should I have ready when I call about a flat?",
      "Give the postcode, the details on any notice and who manages access to the meter cupboard. The team can check whether they can take on the work.",
    ],
  ],
};

// Replace only the shared defaults. An editor's own questions and wording win.
export function updateFaultGuide(page: ProblemPage | PartGuidePage) {
  if (!Object.hasOwn(questions, page.slug)) return;
  const seed = page.type === "problem" ? problem : part;
  if (JSON.stringify(page.faq) === JSON.stringify(seed.faq)) {
    page.faq = questions[page.slug].map(([question, answer]) => ({
      question,
      answer,
    }));
  }
  const quote = partQuote(page.slug);
  if (quote && page.type === "part_guide") {
    if (page.metaTitle === quote.seed.metaTitle) page.metaTitle = quote.title;
    if (page.metaDescription === quote.seed.metaDescription)
      page.metaDescription = quote.description;
  }
  if (page.slug === "gas-pressure-regulator") {
    page.cta = { ...page.cta };
    if (page.cta.heading === part.cta.heading)
      page.cta.heading = "Request a gas engineer visit";
    if (page.cta.text === part.cta.text)
      page.cta.text =
        "Tell us what the engineer’s report says and where the property is. We’ll check who needs to attend and confirm availability.";
  }
  if (page.slug === initial.slug) {
    if (page.metaTitle === initial.metaTitle)
      page.metaTitle = "Boiler Pressure Dropping | First Low Pressure Warning";
    if (page.intro === initial.intro)
      page.intro =
        "Seeing a low pressure warning for the first time? Note when it appeared, any code on the display and whether the heating or hot water has stopped. These details help the engineer plan the visit.";
  }
  if (page.slug === repeated.slug) {
    if (page.metaTitle === repeated.metaTitle)
      page.metaTitle =
        "Boiler Keeps Losing Pressure After a Top-Up | Repair Guide";
    if (page.intro === repeated.intro)
      page.intro =
        "If the warning returns after a top-up or repair, the time between pressure drops can help the engineer trace the fault. Tell us what changed after the last visit and whether the problem is happening more often.";
  }
}
