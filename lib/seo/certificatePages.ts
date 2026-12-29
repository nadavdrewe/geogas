import service from "@/content/defaults/service.json";
import home from "@/content/services/gas-safety-certificate.json";
import rental from "@/content/services/landlord-gas-safety-certificate.json";
import type { ServicePage } from "./types";

const homeowner = {
  seed: home,
  metaTitle: "Gas Safety Certificate in London & Sussex | Geo Gas",
  metaDescription:
    "Book a home gas safety check in London or Sussex. Find out what the engineer checks, when to ask for a CP12 and how to arrange repairs after a fault.",
  intro:
    "Tell us which appliances you want checked and what paperwork you need. If you already have a report that lists a fault, we can help you arrange the repair.",
  pricingGuidance:
    "List each appliance, including any gas fire or hob, so we can confirm the price before you book.",
  bodies: [
    "A Gas Safe registered engineer checks the agreed appliances and their flues. Before the visit, let us know if a meter or appliance is in a locked cupboard so you can arrange access.",
    "If you live in your own home, tell us whether you want a safety check, a boiler service or both. If you let the property, ask for a landlord gas safety record, often called a CP12.",
    "Read the entry for each appliance. Look for the fault the engineer found, any action already taken and any work still needed. Keep the report handy when asking for a repair estimate.",
  ],
  faq: [
    {
      question: "Does a boiler service cover the whole home?",
      answer:
        "A boiler service focuses on the boiler. If you want a gas hob or fire checked as well, mention it when you book so we can confirm the scope and cost.",
    },
    {
      question: "How often should I have gas appliances checked at home?",
      answer:
        "The Health and Safety Executive recommends a safety check at least once a year by a Gas Safe registered engineer. If you suspect an appliance is unsafe, stop using it and get help straight away.",
    },
    {
      question: "My report lists a fault. Should I book another check?",
      answer:
        "Tell us which appliance is affected and read out the action on the report. If it calls for repair work, ask for a repair visit and follow the engineer’s instructions about when the appliance can be used again.",
    },
  ],
};
const landlord = {
  seed: rental,
  metaTitle: "Landlord Gas Safety Certificate (CP12) | London & Sussex",
  metaDescription:
    "Arrange a landlord gas safety check in London or Sussex. See CP12 inspection prices, what to give tenants and how to book repairs for defects on the record.",
  intro:
    "Book an annual gas safety check for a rental property. Tell us the postcode, the appliances you provide and who can let the engineer in. If you already have a CP12, check it for outstanding repairs.",
  pricingGuidance:
    "Check the inspection rate for your appointment time and the number of appliances. Ask for a separate quote for any repair.",
  bodies: [
    "The landlord gas safety record, often called a CP12, identifies the appliances and flues checked, the date and the engineer. It also records safety defects and any action taken during the visit.",
    "Give the agent the last record and a list of appliances. Agree the access window with the tenant and arrange keys for any shared meter cupboard. Tell the engineer who can approve work if they find a fault.",
    "The engineer should issue the record when the checks are complete, even if further work is needed. Keep the repair invoice or written confirmation of the work with the original record.",
  ],
  faq: [
    {
      question: "Do I need a boiler service as well as a CP12?",
      answer:
        "A gas safety check and maintenance are separate tasks. A service may leave out checks needed for the landlord record. Ask what each visit includes if you want to arrange both together.",
    },
    {
      question: "When should my tenant get the record?",
      answer:
        "For a typical residential tenancy, give existing tenants a copy within 28 days of the check. Give new tenants their copy before they move in.",
    },
    {
      question: "What if the engineer disconnects the tenant’s heating?",
      answer:
        "Keep the unsafe appliance out of use. Provide emergency heating for the tenant while you arrange the necessary work with a suitably qualified Gas Safe registered engineer.",
    },
  ],
};

// Preserve individual edits and the heading-based links used by existing customers.
export function updateCertificateCopy(page: ServicePage) {
  const copy =
    page.slug === home.slug
      ? homeowner
      : page.slug === rental.slug
      ? landlord
      : null;
  if (!copy) return;
  for (const field of [
    "metaTitle",
    "metaDescription",
    "intro",
    "pricingGuidance",
  ] as const) {
    if (page[field] === copy.seed[field]) page[field] = copy[field];
  }
  page.sections = page.sections.map((section) => {
    const i = copy.seed.sections.findIndex(
      (original) =>
        original.heading === section.heading && original.body === section.body
    );
    return i < 0 ? section : { ...section, body: copy.bodies[i] };
  });
  if (JSON.stringify(page.faq) === JSON.stringify(service.faq))
    page.faq = copy.faq;
}
