import boiler from "@/content/services/boiler-repair.json";
import emergency from "@/content/services/emergency-boiler-repair.json";
import defaults from "@/content/defaults/service.json";
import type { ServicePage } from "./types";

const standard = {
  seed: boiler,
  title: "Boiler Repair in London & Sussex | Call-Out Costs | Geo Gas",
  description:
    "No heating, no hot water or a boiler fault? Estimate labour including VAT, check local coverage and request a Gas Safe engineer in London or Sussex.",
  intro:
    "No hot water, cold radiators or a fault code on the display? Check the cost of a visit and request a Gas Safe registered engineer. For urgent repairs, call our 24-hour line.",
  faq: [
    {
      question: "Can I book a one-off repair without a cover plan?",
      answer:
        "Yes. Give us the boiler make, your postcode and a description of the fault. We’ll confirm when an engineer can visit. You can book without taking out a service contract.",
    },
    {
      question: "What if the fault comes and goes?",
      answer:
        "Tell us when you last had heating and hot water and whether both stopped together. A photo of the display when the fault appeared can help. Leave the casing closed.",
    },
    {
      question: "Will I know the cost before you fit parts?",
      answer:
        "The hourly rate covers the engineer’s time. Once the engineer has traced the fault, they’ll explain the repair and discuss any parts or further visits with you before going ahead.",
    },
  ],
};
const urgent = {
  seed: emergency,
  title: "Emergency Boiler Repair in London & Sussex | 24/7 | Geo Gas",
  description:
    "Call Geo Gas 24/7 for urgent boiler repairs in London and Sussex. Check evening and overnight rates and tell us about lost heating, hot water or leaks.",
  intro:
    "Lost heating or hot water? Call us day or night with your postcode and tell us who is affected. We’ll check local engineer availability and confirm the call-out rate.",
  faq: [
    {
      question: "Can I get a boiler engineer tonight?",
      answer:
        "Call the 24-hour repairs line with your postcode. We’ll check who is available and give you a time window. An online request still needs confirmation.",
    },
    {
      question: "What should I tell the engineer on the phone?",
      answer:
        "Say whether the heating, hot water or both have stopped, when it happened and whether anyone is especially vulnerable to the cold. Mention any visible water leak. Only share a fault code if you already have it.",
    },
    {
      question: "What if a part isn’t available overnight?",
      answer:
        "The engineer will explain what they found, what can be done during the first visit and what needs a return visit. Ask for the part price and any further labour costs before agreeing to the work.",
    },
  ],
};

export function isRepairPage(slug: string) {
  return slug === boiler.slug || slug === emergency.slug;
}

// Change the shipped text only. Keep edits made through the content panel.
export function updateRepairCopy(page: ServicePage) {
  const copy = page.slug === emergency.slug ? urgent : standard;
  if (page.metaTitle === copy.seed.metaTitle) page.metaTitle = copy.title;
  if (page.metaDescription === copy.seed.metaDescription)
    page.metaDescription = copy.description;
  if (page.intro === copy.seed.intro) page.intro = copy.intro;
  if (JSON.stringify(page.faq) === JSON.stringify(defaults.faq))
    page.faq = copy.faq;
}
