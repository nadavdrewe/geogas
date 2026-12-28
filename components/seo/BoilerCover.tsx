import { ArrowUpRight } from "lucide-react";
import Link from "@/components/site/SiteLink";
import type { BrandServicePage } from "@/lib/seo/types";

const checks = {
  "baxi-boiler-repair": {
    title: "Can’t find your Baxi warranty?",
    detail:
      "My Baxi can find warranty documents using the boiler serial number and the postcode where it was installed. If you’ve just moved in, try the paperwork left with the boiler manual.",
    label: "Find Baxi warranty documents",
    url: "https://warranty.baxi.co.uk/warranty/documents/search",
  },
  "glow-worm-boiler-repair": {
    title: "Who should repair a Glow-worm under guarantee?",
    detail:
      "Glow-worm arranges its own engineers for guarantee repairs. Check myGlow-worm for your cover and any appointment already booked. The Benchmark logbook can help you find the boiler serial number.",
    label: "Check cover with Glow-worm",
    url: "https://www.glow-worm.co.uk/homeowner/repairs-and-servicing/myglow-worm-web/",
  },
  "ideal-boiler-repair": {
    title: "How old is your Ideal boiler?",
    detail:
      "Look for the installation date on the Benchmark certificate inside the manual. If it’s missing, Ideal can check the age using the serial number. Ask Ideal to confirm whether the fault is covered before paying for a visit.",
    label: "Read Ideal’s warranty guidance",
    url: "https://idealheating.com/support/faqs/warranties",
  },
  "vaillant-boiler-repair": {
    title: "Is your Vaillant still under guarantee?",
    detail:
      "Check the appliance in myVaillant Web for guarantee and service details. If the same fault has returned since a Vaillant repair, have the previous repair details to hand when you ask about cover.",
    label: "Check your myVaillant account",
    url: "https://vaillant.co.uk/service/myvaillant-web/",
  },
  "worcester-bosch-boiler-repair": {
    title: "Where’s your Worcester Bosch guarantee?",
    detail:
      "MyBosch lets you download the guarantee certificate and check the boiler’s name and serial number. Keep your annual service records with it so Worcester Bosch can check whether the repair is covered.",
    label: "Find your MyBosch certificate",
    url: "https://www.worcester-bosch.co.uk/MyBoschGuarantee",
  },
};

export function boilerCover(page: BrandServicePage) {
  return page.serviceKey === "boiler-repair" && Object.hasOwn(checks, page.slug)
    ? checks[page.slug as keyof typeof checks]
    : null;
}

export default function BoilerCover({ page }: { page: BrandServicePage }) {
  const check = boilerCover(page);
  if (!check) return null;
  return (
    <section id="boiler-cover" className="seo-page__card">
      <h2>{check.title}</h2>
      <p>{check.detail}</p>
      <p>
        <a className="gg-text" href={check.url}>
          {check.label} <ArrowUpRight size={17} aria-hidden />
        </a>
      </p>
      <p>
        If you need a private repair, Geo Gas charges separately for labour and
        parts. Check our{" "}
        <Link href="/gas-engineer-london#home-pricing">
          London gas repair rates
        </Link>{" "}
        or{" "}
        <Link href="/boiler-repair#repair-cost">
          estimate a boiler visit in London or Sussex
        </Link>
        . Tell us the model and any fault code you’ve seen. Leave the casing
        closed.
      </p>
    </section>
  );
}
