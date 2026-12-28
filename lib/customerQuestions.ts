import { defaultSiteContent, type SiteContent } from "@/data/siteContent";
import { gasSafe } from "@/lib/companyRegistration";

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
export function customerQuestions(content: SiteContent) {
  return content.home.faq.items.map((item) => {
    const original = defaultSiteContent.home.faq.items.find(
      (q) => q.number === item.number,
    );
    if (original?.question !== item.question || original.answer !== item.answer)
      return item;
    return { ...item, answer: answers[item.number] ?? item.answer };
  });
}
