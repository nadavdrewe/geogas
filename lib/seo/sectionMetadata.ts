import { defaultSiteContent } from "@/data/siteContent";

// Upgrade generic seed copy without masking titles or descriptions edited in the CMS.
const defaults = {
  ...defaultSiteContent.pages,
  guides: defaultSiteContent.guidesPage,
};
const snippets = {
  about: [
    "Meet Our London & Sussex Gas Engineers | Geo Gas Services",
    "Meet the engineers and office team behind Geo Gas Services. See our vans, watch installations and read customer reviews from London and Sussex.",
  ],
  services: [
    "Gas, Heating & Plumbing Services in London & Sussex | Geo Gas",
    "Compare boiler repairs, servicing, new installations and gas safety checks. Request a visit for heating, plumbing or drainage in London and Sussex.",
  ],
  pricing: [
    "Gas Engineer Call-Out Rates & Boiler Service Prices | Geo Gas",
    "Compare hourly gas repair rates including VAT in London and Sussex. Estimate labour by visit length and check boiler servicing and landlord inspection prices.",
  ],
  contact: [
    "Book a Gas Engineer in London or Sussex | Geo Gas Services",
    "Request a repair, boiler service or gas safety check. Send your postcode and job details or call the London or Sussex team for urgent repairs.",
  ],
  contracts: [
    "Boiler & Home Cover Plans in London and Sussex | Geo Gas",
    "Compare GEO Starter and GEO Complete. Check monthly costs, annual servicing, claim limits and exclusions for boiler, heating and plumbing cover.",
  ],
  faq: [
    "Gas Engineer Visits & Home Cover FAQs | Geo Gas Services",
    "Check what to expect from a visit, how to request a repair and what your boiler or plumbing cover includes. Search answers from the Geo Gas team.",
  ],
  helpAdvice: [
    "Common Boiler Problems & Heating Help | Geo Gas Services",
    "Check common causes of cold radiators, pressure problems, noisy boilers and heating controls that won’t respond. Find out when to call an engineer.",
  ],
  guides: [
    "Boiler Faults, Gas Safety & Local Engineers | Geo Gas Guides",
    "Find a boiler fault by symptom or brand, compare safety checks and servicing, or find a local gas engineer in Camden, Islington or Hackney.",
  ],
} as const;

export function sectionMetadata(
  key: keyof typeof snippets,
  current: { metaTitle: string; metaDescription: string },
) {
  const original = defaults[key];
  const [title, description] = snippets[key];
  return {
    title: current.metaTitle === original.metaTitle ? title : current.metaTitle,
    description:
      current.metaDescription === original.metaDescription
        ? description
        : current.metaDescription,
  };
}
