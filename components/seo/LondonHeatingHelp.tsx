import Link from "@/components/site/SiteLink";
import { ArrowUpRight } from "lucide-react";
import type { LocationServicePage } from "@/lib/seo/types";

const help = {
  Camden: {
    heading: "Camden Council heating and hot water repairs",
    body: "If the council manages your communal system, check for an existing report before raising a new one. For updates on a heating repair already in progress, Camden lists the contractors to contact.",
    href: "https://www.camden.gov.uk/report-a-housing-repair",
    label: "Check or report a Camden repair",
    guide:
      "https://www.camden.gov.uk/heating-hot-water-and-gas-supply-service-charge",
    guideLabel: "Camden heating and gas charges",
  },
  Hackney: {
    heading: "Does Hackney Council manage the repair?",
    body: "Council tenants can report non-emergency repairs inside their homes online. For communal areas, or if you own the flat, Hackney asks you to phone the council. The repairs page lists the number and opening hours.",
    href: "https://www.hackney.gov.uk/housing/repairs/repairs-council-housing",
    label: "Contact Hackney Council repairs",
  },
  Islington: {
    heading: "Reporting an Islington Council heating fault",
    body: "Islington lists separate routes for faults in the home, shared areas and emergencies. Tell the council whether you’ve lost heat, hot water or both and whether other homes are affected.",
    href: "https://www.islington.gov.uk/housing/repairs-and-estate-management/repairs",
    label: "Choose an Islington repair",
    guide:
      "https://www.islington.gov.uk/housing/repairs-and-estate-management/estate-management/communal-heating",
    guideLabel: "How Islington communal heating works",
  },
} as const;

export function heatingHelp(page: LocationServicePage) {
  return ["gas-engineer", "boiler-repair", "emergency-boiler-repair"].includes(
    page.serviceKey,
  ) && Object.hasOwn(help, page.location)
    ? help[page.location as keyof typeof help]
    : null;
}

export default function LondonHeatingHelp({
  page,
}: {
  page: LocationServicePage;
}) {
  const item = heatingHelp(page);
  if (!item) return null;
  return (
    <section className="seo-page__card" id="council-repairs">
      <h2>{item.heading}</h2>
      <p>{item.body}</p>
      <p>
        <a className="gg-text" href={item.href}>
          {item.label} <ArrowUpRight size={17} aria-hidden />
        </a>
      </p>
      {"guide" in item && (
        <p>
          <a className="gg-text" href={item.guide}>
            {item.guideLabel} <ArrowUpRight size={17} aria-hidden />
          </a>
        </p>
      )}
      {page.serviceKey === "gas-engineer" && (
        <p>
          Pay a gas bill directly?{" "}
          <Link className="gg-text" href="/gas-supplier-london">
            Find your supplier and check the meter number
          </Link>
        </p>
      )}
    </section>
  );
}
