import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "@/components/site/SiteLink";
import { requestPath } from "@/components/site/jobs";
import styles from "./examples.module.css";

// Checkatrade review dates, not visit dates. Keep the customer's account
// separate from our guidance and avoid inferring a cause from a symptom.
const examples = [
  {
    district: "W2",
    date: "2025-01-06",
    published: "6 January 2025",
    title: "Boiler, flue and pipework",
    account:
      "A customer reported that Aaron fixed problems with the boiler, flue and pipework, as well as a gas leak at the cooker.",
    advice:
      "If an engineer has already made your home safe, have their report ready. Tell us which appliances they left switched off.",
    href: "#gas-turned-off",
    action: "After an emergency visit",
  },
  {
    district: "W9",
    date: "2024-09-30",
    published: "30 September 2024",
    title: "No hot water at the taps",
    account:
      "A customer lost hot water on a Friday evening. They reported that Aaron restored it by fixing a plumbing fault at the hot water tank.",
    advice:
      "Tell us whether all the taps run cold and whether the radiators still heat up. Mention a separate hot water cylinder if you have one.",
    href: requestPath("plumbing"),
    action: "Request a plumbing visit",
  },
  {
    district: "SW15",
    date: "2024-10-01",
    published: "1 October 2024",
    title: "Broken thermostat",
    account:
      "A customer said the engineer replaced a faulty thermostat and showed them how to use the new one.",
    advice:
      "If the heating stays off, tell us what the thermostat shows and when you expected the heating to start. We’ll check the cause before recommending parts.",
    href: requestPath("gas-engineer-london"),
    action: "Request a heating repair",
  },
];

export default function RepairExamples() {
  return (
    <section
      className="gg-muted"
      id="london-repairs"
      aria-labelledby="repairs-title"
    >
      <div className={"gg-wrap gg-section " + styles.examples}>
        <div>
          <span className="gg-label">Customer reports</span>
          <h2 id="repairs-title">Gas and heating repairs in London</h2>
          <p>
            These summaries come from verified Checkatrade reviews. The dates
            show when customers posted their reviews.
          </p>
          <a
            className="gg-text"
            href="https://www.checkatrade.com/trades/geogasserviceslondon/reviews"
          >
            Read the Checkatrade reviews <ArrowUpRight size={18} aria-hidden />
          </a>
          <div>
            <Link className="gg-text" href="#london-reviews">
              Read or leave a review on other sites <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
          <p className={styles.safety}>
            Smell gas or suspect a leak? From a safe place, call the National
            Gas Emergency Service immediately on{" "}
            <a href="tel:0800111999">0800 111 999</a>.
          </p>
        </div>
        <div>
          {examples.map(
            ({
              district,
              date,
              published,
              title,
              account,
              advice,
              href,
              action,
            }) => (
              <article key={district} id={"repair-" + district.toLowerCase()}>
                <h3>
                  <span>{district}</span> {title}
                </h3>
                <time dateTime={date}>Checkatrade review · {published}</time>
                <p>{account}</p>
                <p>
                  <strong>For your visit</strong> {advice}
                </p>
                <Link className="gg-text" href={href}>
                  {action} <ArrowRight size={17} aria-hidden />
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
