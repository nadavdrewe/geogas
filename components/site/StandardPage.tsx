import { getSiteContent } from "@/lib/siteContent";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { buildBreadcrumbs } from "@/lib/seo/schema";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import Link from "@/components/site/SiteLink";
import { ReactNode } from "react";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import SubscribeArea from "@/components/containers/home/SubscribeArea";
import Intro, { type IntroProps } from "./Intro";
import { RequestLink } from "./Services";

export default async function StandardPage({
  path,
  children,
  job,
  ...intro
}: IntroProps & { children: ReactNode; job?: string; path?: string }) {
  const company = path ? buildSeoCompanyInfo(await getSiteContent()) : null;
  return (
    <>
      <HeaderTwo job={job} />
      <main className="gg-site">
        {path && company && (
          <SeoStructuredData
            items={[buildBreadcrumbs(company, [{ name: intro.crumb, path }])]}
          />
        )}
        <Intro {...intro} />
        {children}
        <section className="gg-local">
          <div className="gg-wrap gg-end">
            <div>
              <h2>Speak to the team</h2>
              <Link href="/gas-engineer-london">
                Check London coverage and call-out rates
              </Link>
            </div>
            <RequestLink
              job={job}
              label={
                job === "contracts" ? "Ask about cover" : "Request a visit"
              }
            />
          </div>
        </section>
        <SubscribeArea />
      </main>
      <FooterTwo />
    </>
  );
}
