import diverter from "@/content/parts/boiler-diverter-valve.json";
import vessel from "@/content/parts/boiler-expansion-vessel.json";
import relief from "@/content/parts/pressure-relief-valve.json";
import radiator from "@/content/parts/thermostatic-radiator-valve.json";
import thermostat from "@/content/parts/boiler-thermostat.json";

// Keep a repairer's diagnosis separate from examples supplied by a customer.
const quotes: Record<
  string,
  {
    seed: { metaTitle: string; metaDescription: string };
    title: string;
    description: string;
    heading: string;
    detail: string;
    related: string;
    label: string;
  }
> = {
  "boiler-diverter-valve": {
    seed: diverter,
    title: "Boiler Diverter Valve | Hot Water Faults & Repair Quotes",
    description:
      "Heating works but the taps run cold? Learn what to tell a combi boiler engineer and what to check in a diverter valve repair quote.",
    heading: "What does a diverter valve quote include?",
    detail:
      "Ask whether the price covers the complete valve or a smaller component. Give the engineer your combi boiler model and check whether the first visit and fitting are priced separately.",
    related: "boiler-not-heating-water",
    label: "Heating works but the taps run cold",
  },
  "boiler-expansion-vessel": {
    seed: vessel,
    title: "Boiler Expansion Vessel | Pressure Changes & Repair Costs",
    description:
      "Pressure changes as your boiler warms up? See what to report, what to ask about recharging or replacing the expansion vessel and how to estimate labour.",
    heading: "Does the vessel need replacing?",
    detail:
      "Ask the engineer whether the quote is for recharging the existing vessel or fitting a new one. If the boiler is in a tight kitchen cupboard, mention any access restrictions before agreeing a time.",
    related: "pressure-relief-valve",
    label: "Why the relief valve may also need checking",
  },
  "pressure-relief-valve": {
    seed: relief,
    title: "Boiler Pressure Relief Valve (PRV) | Leaks & Repair Quotes",
    description:
      "Find out why a boiler repair quote might include both a pressure relief valve and an expansion vessel, and what to ask before approving work.",
    heading: "Why are there two parts on my quote?",
    detail:
      "A pressure relief valve can open because pressure has risen elsewhere in the system. If the quote also lists an expansion vessel, ask what the engineer found during testing and how much each part costs.",
    related: "boiler-expansion-vessel",
    label: "How the expansion vessel controls pressure",
  },
  "thermostatic-radiator-valve": {
    seed: radiator,
    title: "Thermostatic Radiator Valve (TRV) | Faults & Replacement",
    description:
      "One radiator stays cold? Find out what a TRV does, what to report to an engineer and how to compare quotes for a valve head or complete replacement.",
    heading: "Is the quote for a valve head or the whole TRV?",
    detail:
      "Check how many radiators the price covers. Ask whether the engineer needs to replace the head, the valve body or both, and whether the price includes any draining and refilling needed. Confirm the hourly rate for radiator work.",
    related: "boiler-thermostat",
    label: "How a room thermostat differs from a radiator valve",
  },
  "boiler-thermostat": {
    seed: thermostat,
    title: "Boiler Thermostat | Heating Controls & Repair Quotes",
    description:
      "Heating comes on at the wrong time? Check what to tell the engineer and whether your quote covers the thermostat, receiver and setup.",
    heading: "What comes with a replacement thermostat?",
    detail:
      "Check whether the price covers a room control, a receiver at the boiler or a complete kit. For a smart thermostat, ask whether the engineer will set up the schedule and show you how to use it.",
    related: "thermostatic-radiator-valve",
    label: "Only one radiator is affected",
  },
};
export const partQuote = (slug: string) =>
  Object.hasOwn(quotes, slug) ? quotes[slug] : undefined;
