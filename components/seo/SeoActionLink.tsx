import { ChevronRight } from "lucide-react";
import Link from "@/components/site/SiteLink";

type SeoActionLinkProps = {
  href: string;
  label: string;
  className: string;
};

const isExternalHref = (href: string) =>
  href.startsWith("http://") ||
  href.startsWith("https://") ||
  href.startsWith("tel:") ||
  href.startsWith("mailto:");

const SeoActionLink = ({ href, label, className }: SeoActionLinkProps) => {
  if (isExternalHref(href)) {
    return (
      <a
        className={className}
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
      >
        <span className="seo-action-link__label">{label}</span>
        <ChevronRight size={18} aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link className={className} href={href}>
      <span className="seo-action-link__label">{label}</span>
      <ChevronRight size={18} aria-hidden="true" />
    </Link>
  );
};

export default SeoActionLink;
