import { visitService } from "@/lib/seo/visit";
import Image from "next/image";
import Link from "@/components/site/SiteLink";
import { ArrowRight, Phone } from "lucide-react";
import { SeoCompanyInfo } from "@/lib/seo/company";
import { getSeoPageVisuals } from "@/lib/seo/pageVisuals";
import { SeoPage } from "@/lib/seo/types";
import { RequestLink } from "@/components/site/Services";

type SeoHeroProps = {
  company: SeoCompanyInfo;
  page: SeoPage;
  summaryTitle: string;
  summaryItems: { label: string; value: string }[];
};

export default function SeoHero({
  company,
  page,
  summaryTitle,
  summaryItems,
}: SeoHeroProps) {
  const { heroImage } = getSeoPageVisuals(page);
  const area = page.type === "location_service";
  const job = visitService(page);
  const urgent = job === "emergency-boiler-repair";
  return (
    <section
      className="gg-detail"
      data-scene={
        area ? "rooftops" : page.type === "service" ? "workshop" : "boiler"
      }
    >
      <div className="gg-wrap gg-pair">
        <div>
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link> /{" "}
            {area ? (
              <Link href="/gas-engineer-london">London</Link>
            ) : page.type === "service" ? (
              <Link href="/services">Services</Link>
            ) : (
              <Link href="/guides">Guides</Link>
            )}
          </nav>
          <h1>{page.h1}</h1>
          <p>{page.intro}</p>
          <div className="gg-actions">
            {urgent ? (
              <a className="gg-btn" href={company.emergencyPhoneHref}>
                <Phone size={18} />
                24/7 · {company.emergencyPhoneDisplay}
              </a>
            ) : (
              <RequestLink job={job} />
            )}
            {page.slug === "boiler-repair" ? (
              <a className="gg-text" href={company.emergencyPhoneHref}>
                <Phone size={17} /> Urgent · {company.emergencyPhoneDisplay}
              </a>
            ) : (
              <a className="gg-text" href={company.londonOfficePhoneHref}>
                <Phone size={17} />
                London {company.londonOfficePhoneDisplay}
              </a>
            )}
          </div>
        </div>
        {heroImage ? (
          <Image
            className="gg-detail-photo"
            src={heroImage.src}
            width={560}
            height={420}
            alt={heroImage.alt}
            preload
          />
        ) : (
          <aside className="gg-facts">
            <h2>{summaryTitle}</h2>
            <dl>
              {summaryItems.map((s) => (
                <div key={s.label}>
                  <dt>
                    {s.label === "Local proof" ? "Local visits" : s.label}
                  </dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <Link
              className="gg-text"
              href={
                job === "gas-engineer-london"
                  ? "/gas-engineer-london#home-pricing"
                  : job === "boiler-service" || job?.includes("certificate")
                    ? "/pricing#servicing-prices"
                    : job === "boiler-installation"
                      ? "/pricing#installation-prices"
                      : "/pricing#callout-rates"
              }
            >
              View prices <ArrowRight size={17} />
            </Link>
          </aside>
        )}
      </div>
    </section>
  );
}
