import { ArrowRight } from "lucide-react";
import Link from "@/components/site/SiteLink";
import { SeoLink } from "@/lib/seo/types";

type SeoInternalLinksProps = {
  links: SeoLink[];
  title?: string;
};

const SeoInternalLinks = ({
  links,
  title = "Related pages",
}: SeoInternalLinksProps) => {
  if (!links.length) return null;
  return (
    <section id="page-related" className="seo-page__card">
      <h2>{title}</h2>
      <div className="seo-page__links-grid">
        {links.map((link) => (
          <Link key={`${link.href}-${link.label}`} href={link.href} className="seo-page__link">
            <span>{link.label}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
};

export default SeoInternalLinks;

