import {
  defaultSiteContent,
  type FaqItem,
  type SiteContent,
} from "@/data/siteContent";
import { gasSafe } from "@/lib/companyRegistration";
import { londonRates } from "@/lib/repairPricing";
import { requestPath } from "@/components/site/jobs";

// Rewrite only the original brochure text. An editor's changes take priority.
const answers: Record<string, string> = {
  "01": "Yes. Customers with a home cover plan can call the helpline at any time. We aim to respond within 24 hours. Let us know if anyone at home is particularly vulnerable.",
  "02": `Yes. Our Gas Safe business number is ${gasSafe.number}. Choose Check on the Gas Safe Register and enter that number to find Geo Gas Services London Ltd. Ask to see your engineer’s Gas Safe ID card and check that the work you need is listed on the back.`,
  "03": "We check the boiler, test how it fires, analyse flue gases, check and adjust pressure, and clean the condensate trap. We provide written confirmation afterwards.",
  "04": "The annual check is a separate plan benefit. It does not count as a repair claim.",
  "05": "Yes. We can arrange landlord gas safety checks and a CP12 record. Tell us how many gas appliances you have and whether you need a boiler service at the same visit.",
  "06": "Cover includes your gas boiler, flue and controls, thermostats, pumps, motorised valves, programmer, radiators, pipes and fittings. Check your plan for limits and exclusions.",
  "07": "Complete adds internal plumbing, accessible water supply pipework, internal drains and waste pipes. Check the limits and exclusions for each item.",
  "08": "Yes. Examples include pre-existing faults, frost damage, sludge or scale, shared drains and inaccessible buried pipes. Check the full terms for your plan, including limits for unoccupied homes.",
  "10": "No. Our home cover plans exclude guest houses and B&Bs.",
};
type CustomerQuestion = FaqItem & {
  link?: { href: string; label: string };
};

function repairQuestions(content: SiteContent): CustomerQuestion[] {
  const rates = londonRates(content.pricingPage);
  return [
    {
      number: "repair-cost",
      question: "How much does a gas repair cost in London?",
      answer: rates
        ? `Our call-out rate (${rates.period}) is ${rates.first} for the first hour of labour, then ${rates.extra} per extra 15 minutes. For example, 90 minutes at that rate costs ${rates.ninety}. These prices include VAT. Parts cost extra.`
        : "The labour rate depends on the time of your visit. Tell us your postcode and when you need an engineer so we can confirm the call-out cost and any extra charges.",
      link: {
        href: "/gas-engineer-london#home-pricing",
        label: rates
          ? "Estimate your London repair cost"
          : "Check London repair rates",
      },
    },
    {
      number: "one-off",
      question: "Can I book a one-off gas repair without home cover?",
      answer:
        "Yes. You can request a single visit for a faulty gas appliance or pipework. For a London flat, include your postcode, the appliance and who can give the engineer access. We’ll confirm availability before your visit.",
      link: {
        href: requestPath("gas-engineer-london"),
        label: "Request a London gas repair",
      },
    },
    {
      number: "boiler-fault",
      question: "What should I tell you if I have no heating or no hot water?",
      answer:
        "Tell us whether all the taps run cold and whether the radiators still heat up. Include the boiler make, any fault code already on display and whether you have a separate hot water cylinder. That helps us plan the visit.",
      link: {
        href: requestPath("boiler-repair"),
        label: "Request a boiler repair",
      },
    },
    {
      number: "areas",
      question: "Which parts of London do you cover for gas repairs?",
      answer:
        "We cover London, including Camden, Hackney and Islington. Send your postcode so the office can check availability on your street. If you need a particular appliance repaired, tell us which one when you enquire.",
      link: {
        href: "/gas-engineer-london#london-areas",
        label: "Find your borough and service",
      },
    },
  ];
}

export function customerQuestions(content: SiteContent): CustomerQuestion[] {
  const existing = content.home.faq.items.map((item) => {
    const original = defaultSiteContent.home.faq.items.find(
      (q) => q.number === item.number,
    );
    if (original?.question !== item.question || original.answer !== item.answer)
      return item;
    return { ...item, answer: answers[item.number] ?? item.answer };
  });
  return [
    ...repairQuestions(content).filter(
      (q) =>
        !existing.some(
          (item) => item.number === q.number || item.question === q.question,
        ),
    ),
    ...existing,
  ];
}
