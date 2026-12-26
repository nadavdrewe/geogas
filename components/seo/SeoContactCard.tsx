import Image from "next/image";
import { SeoCompanyInfo } from "@/lib/seo/company";
import { SeoCtaBlock } from "@/lib/seo/types";
import SeoActionLink from "@/components/seo/SeoActionLink";
import { portrait } from "@/lib/brandAssets";

type SeoContactCardProps = {
  company: SeoCompanyInfo;
  cta: SeoCtaBlock;
};

const SeoContactCard = ({ company, cta }: SeoContactCardProps) => {
  return (
    <aside className="seo-page__sidebar-card">
      <div className="gg-engineer-panel">
        <Image src={portrait("aaron_hero")} alt="" width={540} height={540} />
      </div>
      {cta.eyebrow ? (
        <span className="seo-page__eyebrow">{cta.eyebrow}</span>
      ) : null}
      <h2>{cta.heading}</h2>
      <p>{cta.text}</p>
      <div className="seo-page__sidebar-actions">
        <SeoActionLink
          className="button-1"
          href={company.londonOfficePhoneHref}
          label={`Call London office ${company.londonOfficePhoneDisplay}`}
        />
        <SeoActionLink
          className="button-2"
          href={company.sussexOfficePhoneHref}
          label={`Call Sussex office ${company.sussexOfficePhoneDisplay}`}
        />
        {cta.primaryHref && cta.primaryLabel ? (
          <SeoActionLink
            className="button-2"
            href={cta.primaryHref}
            label={
              cta.primaryHref.startsWith("/contact")
                ? "Request a visit"
                : cta.primaryLabel
            }
          />
        ) : null}
        <SeoActionLink
          className="button-2"
          href={company.whatsappHref}
          label="WhatsApp us"
        />
      </div>
    </aside>
  );
};

export default SeoContactCard;
