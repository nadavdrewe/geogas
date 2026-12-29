import { partQuote } from "@/lib/seo/partQuotes";
import Link from "@/components/site/SiteLink";
import { SeoCompanyInfo } from "@/lib/seo/company";
import SeoBulletPanel from "@/components/seo/SeoBulletPanel";
import SeoCtaStrip from "@/components/seo/SeoCtaStrip";
import SeoFaqBlock from "@/components/seo/SeoFaqBlock";
import SeoInternalLinks from "@/components/seo/SeoInternalLinks";
import SeoPageScaffold from "@/components/seo/SeoPageScaffold";
import SeoSectionList from "@/components/seo/SeoSectionList";
import { PartGuidePage } from "@/lib/seo/types";

type PartGuidePageTemplateProps = {
  company: SeoCompanyInfo;
  page: PartGuidePage;
};

const PartGuidePageTemplate = ({
  company,
  page,
}: PartGuidePageTemplateProps) => {
  const quote = partQuote(page.slug);
  return (
    <SeoPageScaffold
      company={company}
      page={page}
      summaryTitle="Component guide"
      summaryItems={[
        { label: "Replacement cost", value: page.replacementCost },
        {
          label: "DIY repair",
          value: page.diyAllowed ? "Limited safe checks only" : "Engineer only",
        },
        { label: "Safety", value: page.safetyWarning },
      ]}
      sidebarExtra={
        <SeoBulletPanel
          items={page.symptoms}
          title="Signs it may have failed"
        />
      }
    >
      <SeoSectionList sections={page.sections} />
      {page.slug === "gas-pressure-regulator" && (
        <section className="seo-page__card">
          <h2>Who is arranging the repair?</h2>
          <p>
            If an engineer has already visited, check the notice for the name of
            the organisation handling the work. When you call, tell us whether
            the notice mentions the meter, pipework or an appliance.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#gas-turned-off">
            Check the next steps after a gas shut-off in London
          </Link>
        </section>
      )}
      {page.slug === "boiler-thermostat" && (
        <section className="seo-page__card">
          <h2>What should I ask after a replacement?</h2>
          <p>
            Ask the engineer to show you how to change the temperature and set
            your usual heating times. A customer in SW15 described getting a
            demonstration when their thermostat was replaced.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#repair-sw15">
            See the thermostat replacement and other London repairs
          </Link>
        </section>
      )}
      {quote && (
        <section className="seo-page__card" id="repair-quote">
          <h2>{quote.heading}</h2>
          <p>{quote.detail}</p>
          <p>
            <Link href={"/" + quote.related}>{quote.label}</Link>
          </p>
          <Link className="gg-text" href="/gas-engineer-london#repair-estimate">
            Estimate a London gas repair with parts and labour
          </Link>
        </section>
      )}
      <SeoFaqBlock faq={page.faq} />
      <SeoInternalLinks links={page.internalLinks || []} />
      <SeoCtaStrip company={company} cta={page.cta} />
    </SeoPageScaffold>
  );
};

export default PartGuidePageTemplate;
