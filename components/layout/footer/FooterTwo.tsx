"use client";

import Link from "@/components/site/SiteLink";
import { ArrowUpRight } from "lucide-react";
import { gasSafe, registration } from "@/lib/companyRegistration";
import Brand from "@/components/site/Brand";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { buildSeoCompanyInfo } from "@/lib/seo/company";

export default function FooterTwo() {
  const { content } = useSiteContent();
  const company = buildSeoCompanyInfo(content);
  return (
    <footer className="gg-foot">
      <div className="gg-wrap">
        <div className="gg-columns">
          <div>
            <Brand />
            <p>
              Gas, heating and plumbing for homes and rental properties across
              London and Sussex.
            </p>
            <a href={content.global.brochurePdfPath}>
              Company brochure (PDF) <ArrowUpRight size={15} />
            </a>
            <Link href="/about#company-details">
              Current registered office <ArrowUpRight size={15} />
            </Link>
            <Link href={gasSafe.instructions}>
              Gas Safe business {gasSafe.number} <ArrowUpRight size={15} />
            </Link>
          </div>
          <div>
            <h2>Services</h2>
            <Link href="/gas-engineer-london">London gas engineers</Link>
            {content.footer.linkGroups[0]?.links.map((l) => (
              <Link href={l.href} key={l.href}>
                {l.label}
              </Link>
            ))}
            <Link href="/landlord-gas-safety-certificate">Landlord checks</Link>
          </div>
          <div>
            <h2>Useful links</h2>
            {content.footer.linkGroups[1]?.links.map((l) => (
              <Link href={l.href} key={l.href}>
                {l.label}
              </Link>
            ))}
            <Link href="/#home-reviews">Read or leave a review</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/help-and-advice">Help &amp; advice</Link>
            <Link href="/comics">Everyday Heroes comics</Link>
            <Link href="/competition">Everyday Heroes competition</Link>
          </div>
          <div>
            <h2>Contact us</h2>
            <a href={company.londonOfficePhoneHref}>
              London · {company.londonOfficePhoneDisplay}
            </a>
            <a href={company.sussexOfficePhoneHref}>
              Sussex · {company.sussexOfficePhoneDisplay}
            </a>
            <a href={company.emergencyPhoneHref}>
              24/7 · {company.emergencyPhoneDisplay}
            </a>
            <a href={"mailto:" + company.email}>{company.email}</a>
            <a href={company.whatsappHref}>
              WhatsApp <ArrowUpRight size={15} />
            </a>
            <Link
              href="/#assistant"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                window.dispatchEvent(new Event("geogas:assistant"));
              }}
            >
              Ask our online assistant
            </Link>
          </div>
        </div>
        <div className="gg-copyright">
          <span>
            © {new Date().getFullYear()} {content.footer.copyrightName}
          </span>
          <span>
            {registration.name} · {registration.number}
          </span>
          <Link href="/contracts#contract-terms">Contract terms</Link>
        </div>
      </div>
    </footer>
  );
}
