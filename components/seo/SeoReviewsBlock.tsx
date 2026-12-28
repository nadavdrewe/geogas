import { ArrowUpRight, MessageSquarePlus } from "lucide-react";
import { googleProfile, googleReview } from "@/lib/googleProfile";
import Link from "@/components/site/SiteLink";
import type { BrandServicePage, LocationServicePage, ServicePage } from "@/lib/seo/types";
import styles from "./profile.module.css";

type Props = { page: BrandServicePage | LocationServicePage | ServicePage };

export default function SeoReviewsBlock({ page }: Props) {
  const { reviews = [], serviceKey } = page;
  const boilerRepair =
    serviceKey === "boiler-repair" || serviceKey === "emergency-boiler-repair";
  return (
    <section className="seo-page__card" id="customer-reviews">
      <h2>Geo Gas customer reviews</h2>
      {reviews.length > 0 && (
        <div className="seo-page__review-grid">
          {reviews.map((review) => (
            <article
              key={review.name + review.quote}
              className="seo-page__review"
            >
              <p>&ldquo;{review.quote}&rdquo;</p>
              <strong>{review.name}</strong>
              {review.location ? <span>{review.location}</span> : null}
            </article>
          ))}
        </div>
      )}
      {boilerRepair && (
        <p>
          <Link href="/gas-engineer-london#london-repairs">
            Read about three London repairs
          </Link>{" "}
          customers described on Checkatrade, from a boiler and flue problem
          to a broken thermostat.
        </p>
      )}
      <div className={styles.links}>
        <a href={googleProfile} target="_blank" rel="noreferrer">
          Read Google reviews <ArrowUpRight size={18} aria-hidden />
        </a>
        <a href={googleReview} target="_blank" rel="noreferrer">
          <MessageSquarePlus size={18} aria-hidden /> Leave a Google review
        </a>
        <Link href="/gas-engineer-london#london-reviews">
          Checkatrade, Trustpilot and other review sites
        </Link>
      </div>
    </section>
  );
}
