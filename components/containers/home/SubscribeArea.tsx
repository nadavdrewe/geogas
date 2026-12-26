"use client";
import NewsletterSubscribeForm from "@/components/forms/NewsletterSubscribeForm";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

export default function SubscribeArea() {
  const { content } = useSiteContent();
  const subscribe = content.home.subscribe;
  return (
    <div className="gg-wrap gg-updates" id="home-updates">
      <details>
        <summary>{subscribe.heading}</summary>
        <NewsletterSubscribeForm
          placeholder={subscribe.emailPlaceholder}
          buttonLabel={subscribe.buttonLabel}
          source="home-subscribe-form"
        />
      </details>
    </div>
  );
}
