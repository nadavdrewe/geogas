import defaults from "@/content/defaults/location_service.json";
import camden from "@/content/location-services/gas-engineer-camden.json";
import hackney from "@/content/location-services/gas-engineer-hackney.json";
import islington from "@/content/location-services/gas-engineer-islington.json";
import type { LocationServicePage, SeoFaqItem } from "./types";

function questions(...items: [string, string][]): SeoFaqItem[] {
  return items.map(([question, answer]) => ({ question, answer }));
}

const byService: Record<string, SeoFaqItem[]> = {
  "boiler-repair": questions(
    [
      "Can I book if the boiler has started working again?",
      "Yes. Tell us how long it was off, what the display showed and whether heating and hot water stopped together. An existing photo of the fault code can help.",
    ],
    [
      "Do I need a boiler engineer if only one tap is cold?",
      "Mention which taps still run hot and whether the shower works. The team can help you choose between a plumbing visit and a boiler repair.",
    ],
    [
      "What happens if it needs a new part?",
      "The engineer will discuss the part and its cost with you. If someone else pays for repairs, let us know who can approve the work during the visit.",
    ],
  ),
  "emergency-boiler-repair": questions(
    [
      "Should I wait for a callback if I smell gas?",
      "No. If you smell gas or suspect a carbon monoxide leak, call the National Gas Emergency Service immediately on 0800 111 999 from a safe place.",
    ],
    [
      "What should I say when I call about a breakdown?",
      "Give the postcode and say whether you have lost heating, hot water or both. Mention any water leaking from the boiler and anyone particularly affected by the loss of heat.",
    ],
    [
      "Can the engineer get in if I’m away?",
      "Arrange for someone to meet the engineer. Check they can reach the boiler, heating controls and any locked communal cupboard. Confirm access before agreeing a time.",
    ],
  ),
  "boiler-service": questions(
    [
      "Can I book a service for a boiler showing a fault?",
      "Tell us the fault code before booking. If the boiler has stopped working, ask for a repair and mention when the annual service is due.",
    ],
    [
      "Can I arrange a service without last year’s paperwork?",
      "Yes. Give the boiler make and model if known. If you have the service history or a warranty booklet, leave it out for the engineer.",
    ],
    [
      "Can you also do a landlord gas safety check?",
      "Ask for both when you enquire. List the other gas appliances at the property so the team can confirm the time and price for the combined visit.",
    ],
  ),
  "gas-safety-certificate": questions(
    [
      "Which appliances should I mention?",
      "List the gas appliances you want checked, including any gas hob or fire as well as the boiler. Tell us where they are so we can confirm the right engineer for the job.",
    ],
    [
      "What if I need a record for a rented home?",
      "Choose the landlord gas safety check (CP12) when booking. Give the rental address, renewal date and the name of the person arranging access.",
    ],
    [
      "Can I ask for a repair after an inspection?",
      "Yes. Have the inspection record ready and tell us which appliance the engineer identified. Leave any appliance the engineer disconnected off.",
    ],
  ),
  "landlord-gas-safety-certificate": questions(
    [
      "What details do you need for a CP12 visit?",
      "Give the property address, appliance list, renewal date and the contact for access. If you manage several flats, match each appliance list to the right flat.",
    ],
    [
      "What if the meter is behind a locked door?",
      "Check who holds the key and when they’re available. Tell us if the caretaker or building manager needs advance notice.",
    ],
    [
      "Can an agent approve follow-up repairs?",
      "Tell us who has authority to agree the work, any spending limit and who needs the report. If a repair is already outstanding, mention it when requesting the visit.",
    ],
  ),
};

const engineers = [
  {
    seed: camden,
    metaTitle: "Gas Engineer in Camden | Boiler & Gas Repairs | Geo Gas",
    metaDescription:
      "Arrange a Gas Safe engineer in Camden for a boiler fault or a repair after a gas shut-off. Check call-out rates and who handles shared heating.",
    intro:
      "Has an engineer turned off your gas, or has your boiler stopped working? Tell us what happened and where you live in Camden. We’ll check which repair you need and when we can visit.",
    localProof:
      "In a Camden block, tell us if the boiler is in your flat and who holds the key to the meter cupboard.",
    sections: [
      {
        heading: "Gas turned off after a visit",
        body: "Leave the supply or appliance off. Have the engineer’s notice to hand when you call. Read out which appliance or section of pipework the notice mentions and whether the whole flat is without gas.",
      },
      {
        heading: "A boiler in your own flat",
        body: "Camden Council can supply gas to individual boilers through a shared network. If you’re a leaseholder, check who looks after the boiler itself. A charge for gas on your statement doesn’t tell you who will fix it.",
      },
      {
        heading: "Access to a shared cupboard",
        body: "If a caretaker needs to let the engineer in, find out when they can meet. Give the entrance or block name as well as the postcode so the team can plan access to both the flat and the meter.",
      },
    ],
    faq: questions(
      [
        "Can I book a repair without the notice?",
        "Call and explain what the last engineer told you. Mention who attended and whether they left a job reference. The office can advise what else is needed.",
      ],
      [
        "What if several flats have lost hot water?",
        "Tell the building manager which flats are affected. For a Camden Council block, check the council’s communal repair reports before arranging a private visit.",
      ],
      [
        "I’ve just moved in. What if I don’t know the boiler model?",
        "Give us the postcode, the symptoms and any information in the handover paperwork. You can request a visit without a model number.",
      ],
    ),
  },
  {
    seed: hackney,
    metaTitle: "Gas Engineer in Hackney | Repairs for Homes & Rentals",
    metaDescription:
      "Book a Gas Safe engineer in Hackney for a boiler or gas appliance repair. Check prices, arrange tenant access or report a council housing repair.",
    intro:
      "Need a gas appliance or boiler repaired in Hackney? Tell us which appliance has stopped working, who can let the engineer in and who can agree the cost.",
    localProof:
      "For a rented home in Hackney, give the tenant’s available times and any instructions from the managing agent.",
    sections: [
      {
        heading: "Report a fault in a rented home",
        body: "If you rent privately, tell your landlord or agent what stopped working and when. Ask who will book the repair. If you’re arranging it yourself, confirm who will pay before agreeing to a visit.",
      },
      {
        heading: "A fault after a landlord check",
        body: "Look for the appliance name and the engineer’s comments on the gas safety record. Tell us what work is still outstanding. Leave any appliance the engineer isolated switched off.",
      },
      {
        heading: "Arrange one point of contact",
        body: "If an agent is paying and the tenant is meeting us, give the office a number for whoever can approve extra work. Mention a purchase order or spending limit before the appointment.",
      },
    ],
    faq: questions(
      [
        "What if I own the flat but Hackney Council manages the block?",
        "Check whether the fault is inside your home or affects a shared service. Hackney asks owners to phone its repairs team for work the council handles.",
      ],
      [
        "Can you check a gas hob as well as the boiler?",
        "Mention both appliances when booking. We’ll check the engineer’s qualifications for each job and confirm the time needed.",
      ],
      [
        "Do I need another CP12 for a fault listed on the last one?",
        "For the outstanding work, request a repair and share the wording on the record. Tell the office separately if your next landlord check is due.",
      ],
    ),
  },
  {
    seed: islington,
    metaTitle: "Gas Engineer in Islington | Heating & Hot Water Repairs",
    metaDescription:
      "Need a Gas Safe engineer in Islington? Check who handles communal heating, see call-out costs and arrange a private boiler or heating repair.",
    intro:
      "Cold radiators, no hot water or both? If you have your own boiler in Islington, tell us which rooms or taps are affected. If your block supplies the heat, check who maintains the system first.",
    localProof:
      "For an Islington flat, mention any heat meter or separate hot water cylinder when you describe the fault.",
    sections: [
      {
        heading: "Hot taps but cold radiators",
        body: "Is one room cold or has the whole flat lost heating? Tell us what the thermostat displayed when you expected the heating to come on. Mention if hot water was still available at the time.",
      },
      {
        heading: "Heating works but the water is cold",
        body: "Say whether every tap is affected or only the shower. If you have a hot water cylinder, tell us where it is. The team can check whether to arrange a boiler or plumbing visit.",
      },
      {
        heading: "Heating included in your rent",
        body: "On some Islington estates a central plant supplies several homes. If the system is shared, ask the operator whether a fault has been reported and which equipment in the flat it covers.",
      },
    ],
    faq: questions(
      [
        "Can a flat have a heat meter without a gas boiler?",
        "Yes. A meter can measure the heat delivered to your flat from a shared plant room. Check the operator’s name on your heating statement.",
      ],
      [
        "What if the rest of my block still has heating?",
        "If your heating is communal, report the fault to the operator even when only your flat is affected. Ask which repairs you need to arrange yourself.",
      ],
      [
        "What if my own boiler keeps losing pressure?",
        "Tell us roughly how often the warning appears, whether you’ve noticed water and what work was done last time. A previous repair reference can help.",
      ],
    ),
  },
];

// Only replace the original published copy. Keep custom fields and questions.
export function updateBoroughCopy(page: LocationServicePage) {
  const copy = engineers.find(({ seed }) => seed.slug === page.slug);
  if (copy) {
    for (const key of [
      "metaTitle",
      "metaDescription",
      "intro",
      "localProof",
    ] as const) {
      if (page[key] === copy.seed[key]) page[key] = copy[key];
    }
    if (JSON.stringify(page.sections) === JSON.stringify(copy.seed.sections)) {
      page.sections = copy.sections;
    }
  }
  const faq =
    copy?.faq ??
    (Object.hasOwn(byService, page.serviceKey)
      ? byService[page.serviceKey]
      : null);
  const original =
    page.faq?.length === defaults.faq.length &&
    page.faq.every((item, index) => {
      const seed = defaults.faq[index];
      return (
        item.question === seed.question &&
        (item.answer === seed.answer ||
          (index === 1 &&
            item.answer ===
              "Yes. Emergency appointments are available for urgent faults and unsafe situations."))
      );
    });
  if (original) page.faq = faq ?? defaults.faq;
}
