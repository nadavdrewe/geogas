import Link from "@/components/site/SiteLink";
import { ArrowUpRight } from "lucide-react";

// Only show council routes for the applicable tenure and borough.
const help = {
  "gas-engineer-camden": {
    heading: "Is heating part of your Camden service charge?",
    body: "Check your statement for a heating or hot water charge. If a communal plant serves your flat, tell the building manager whether the problem affects heating, hot water or both. Camden Council explains how it calculates charges for its homes.",
    href: "https://www.camden.gov.uk/heating-hot-water-and-gas-supply-service-charge",
    label: "Camden heating and hot water charges",
  },
  "gas-engineer-hackney": {
    heading: "Who arranges a repair in a Hackney rental?",
    body: "If you rent from Hackney Council, use its repair service to report a heating or hot water breakdown. If you rent privately, tell your landlord or agent what stopped working and when. Agree who will arrange access and pay for a visit before booking.",
    href: "https://www.hackney.gov.uk/housing/repairs/repairs-council-housing",
    label: "Hackney Council housing repairs",
  },
  "gas-engineer-islington": {
    heading: "Does your Islington flat have a heat meter?",
    body: "Some Islington estates supply heat from a shared system. A heat meter can measure your flat’s share even when there’s no individual gas boiler. Check your heating statement for the operator’s details before arranging a private boiler visit.",
    href: "https://www.islington.gov.uk/housing/repairs-and-estate-management/estate-management/communal-heating",
    label: "Islington communal heating guide",
  },
};

export default function LondonHeatingHelp({ slug }: { slug: string }) {
  const item = Object.hasOwn(help, slug)
    ? help[slug as keyof typeof help]
    : null;
  if (!item) return null;
  return (
    <section className="seo-page__card">
      <h2>{item.heading}</h2>
      <p>{item.body}</p>
      <p>
        <a className="gg-text" href={item.href}>
          {item.label}
          <ArrowUpRight size={17} aria-hidden />
        </a>
      </p>
      <p>
        Pay a gas bill directly?{" "}
        <Link className="gg-text" href="/gas-supplier-london">
          Find your supplier and check the meter number
        </Link>
      </p>
    </section>
  );
}
