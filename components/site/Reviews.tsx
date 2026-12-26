import { ArrowUpRight, MessageSquarePlus, Star } from "lucide-react";
import styles from "./reviews.module.css";

const google =
  "https://www.google.com/maps/search/?api=1&query=Geo+Gas+Services&query_place_id=ChIJi1OFvlkbdkgRrG3HVVkmLrk";
const writeGoogle =
  "https://search.google.com/local/writereview?placeid=ChIJi1OFvlkbdkgRrG3HVVkmLrk";

// Public profile snapshots. Keep scores separate and date the comparison.
// Update counts and the visible check date together after verifying the profiles.
const profiles = [
  {
    name: "Google",
    score: "4.9",
    scale: 5,
    count: 77,
    read: google,
    write: writeGoogle,
    text: "Customers talk about new boilers and replacing radiators.",
  },
  {
    name: "Checkatrade",
    score: "10",
    scale: 10,
    count: 110,
    read: "https://www.checkatrade.com/trades/geogasserviceslondon/reviews",
    write:
      "https://www.checkatrade.com/give-feedback/trades/geogasserviceslondon?source=trader_page",
    text: "One London customer describes a tricky boiler and flue replacement and how the team kept them informed.",
  },
  {
    name: "Trustpilot",
    score: "4.8",
    scale: 5,
    count: 38,
    read: "https://uk.trustpilot.com/review/www.geogasservices.uk",
    write: "https://uk.trustpilot.com/evaluate/www.geogasservices.uk",
    text: "A customer describes a visit to replace a leaking joint after the water to the building had to be turned off.",
  },
];

export default function Reviews({ id = "home-reviews" }: { id?: string }) {
  return (
    <section
      className={styles.section}
      id={id}
      aria-labelledby={id + "-heading"}
    >
      <div className="gg-wrap gg-section">
        <div className={styles.head}>
          <div>
            <span className="gg-label">Customer reviews</span>
            <h2 id={id + "-heading"}>What our customers say</h2>
          </div>
          <a
            className="gg-btn"
            href={writeGoogle}
            target="_blank"
            rel="noreferrer"
          >
            <MessageSquarePlus size={19} aria-hidden /> Review us on Google
          </a>
        </div>
        <div className={styles.grid}>
          {profiles.map((p) => (
            <article key={p.name}>
              <h3>{p.name}</h3>
              <div className={styles.rating}>
                <Star size={24} fill="#ffce2b" aria-hidden />
                <strong>
                  {p.score}
                  <small> / {p.scale}</small>
                </strong>
                <span>{p.count} reviews</span>
              </div>
              <p>{p.text}</p>
              <div className={styles.links}>
                <a
                  href={p.read}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={"Read reviews on " + p.name}
                >
                  Read reviews <ArrowUpRight size={16} aria-hidden />
                </a>
                <a
                  href={p.write}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={"Write a review on " + p.name}
                >
                  Write a review <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.more}>
          <a
            href="https://www.facebook.com/GeoGasServices/reviews/"
            target="_blank"
            rel="noreferrer"
          >
            Read or leave a Facebook recommendation{" "}
            <ArrowUpRight size={16} aria-hidden />
          </a>
          <a
            href="https://www.hamuch.com/69508/geo-gas-services-london-ltd#reviews"
            target="_blank"
            rel="noreferrer"
          >
            Read our HaMuch review <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <p className={styles.note}>
          Ratings and review counts checked on{" "}
          <time dateTime="2026-12-26">26 December 2026</time>. Checkatrade
          scores the past 12 months. Each site shows its latest feedback and may
          ask you to sign in. We welcome honest reviews of every visit.
        </p>
      </div>
    </section>
  );
}
