import { ArrowUpRight, MessageSquarePlus } from "lucide-react";
import { googleProfile, googleReview } from "@/lib/googleProfile";
import type { SeoReview } from "@/lib/seo/types";
import styles from "./profile.module.css";

export default function SeoReviewsBlock({ reviews }: { reviews: SeoReview[] }) {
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
      <div className={styles.links}>
        <a href={googleProfile} target="_blank" rel="noreferrer">
          Read Google reviews <ArrowUpRight size={18} aria-hidden />
        </a>
        <a href={googleReview} target="_blank" rel="noreferrer">
          <MessageSquarePlus size={18} aria-hidden /> Leave a Google review
        </a>
      </div>
    </section>
  );
}
