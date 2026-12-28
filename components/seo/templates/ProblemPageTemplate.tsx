import Link from "@/components/site/SiteLink";
import { SeoCompanyInfo } from "@/lib/seo/company";
import SeoBulletPanel from "@/components/seo/SeoBulletPanel";
import SeoCtaStrip from "@/components/seo/SeoCtaStrip";
import SeoFaqBlock from "@/components/seo/SeoFaqBlock";
import SeoInternalLinks from "@/components/seo/SeoInternalLinks";
import SeoPageScaffold from "@/components/seo/SeoPageScaffold";
import SeoSectionList from "@/components/seo/SeoSectionList";
import { ProblemPage } from "@/lib/seo/types";

type ProblemPageTemplateProps = {
  company: SeoCompanyInfo;
  page: ProblemPage;
};

const ProblemPageTemplate = ({ company, page }: ProblemPageTemplateProps) => {
  return (
    <SeoPageScaffold
      company={company}
      page={page}
      summaryTitle="Fault snapshot"
      summaryItems={[
        { label: "Urgency", value: page.urgency },
        { label: "Safety", value: page.safetyWarning },
        { label: "Typical fix", value: page.typicalFixes.join(", ") },
      ]}
      sidebarExtra={
        <>
          <SeoBulletPanel items={page.symptoms} title="Common symptoms" />
          <SeoBulletPanel items={page.safeChecks} title="Safe checks" />
        </>
      }
    >
      <SeoSectionList sections={page.sections} />
      {page.slug === "boiler-pressure-dropping" && (
        <section className="seo-page__card">
          <h2>First warning or a recurring fault?</h2>
          <p>
            Tell the engineer when you first noticed the warning, what the
            display showed and whether the heating still worked. If the pressure
            has fallen again since a previous visit, the time between drops is
            useful too.
          </p>
          <Link className="gg-text" href="/boiler-keeps-losing-pressure">
            What to report if the pressure keeps falling
          </Link>
        </section>
      )}
      {page.slug === "boiler-keeps-losing-pressure" && (
        <section className="seo-page__card">
          <h2>What happened between visits?</h2>
          <p>
            Have the previous job sheet to hand if you have one. Mention any
            parts the engineer changed and how long the pressure held
            afterwards. A drop the same evening tells the team something
            different from a drop three weeks later.
          </p>
          <Link className="gg-text" href="/boiler-pressure-dropping">
            Seeing a low pressure warning for the first time?
          </Link>
        </section>
      )}
      {page.slug === "boiler-not-igniting" && (
        <section className="seo-page__card">
          <h2>Did an engineer turn off the gas?</h2>
          <p>
            The visit report should tell you who is arranging the next repair.
            Check whether it names the gas network or asks you to find an
            engineer for work inside the property.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#gas-turned-off">
            Who to contact in London after a gas shut-off
          </Link>
        </section>
      )}
      {page.slug === "radiators-not-heating-up" && (
        <section className="seo-page__card">
          <h2>Are all the rooms cold?</h2>
          <p>
            Tell us which rooms have heat, whether the hot water still works and
            if the heating follows its usual schedule. In one SW15 home, the
            repair involved the thermostat.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#repair-sw15">
            Read about the thermostat repair in SW15
          </Link>
        </section>
      )}
      <SeoBulletPanel
        items={page.doNotDiy}
        title="Do not DIY these repairs"
        tone="warning"
      />
      <SeoBulletPanel items={page.typicalFixes} title="What usually fixes it" />
      <section className="seo-page__card">
        <h2>Do you need an engineer today?</h2>
        <p>
          For an urgent boiler breakdown, call{" "}
          <a href={company.emergencyPhoneHref}>
            {company.emergencyPhoneDisplay}
          </a>{" "}
          to check availability. Tell us your postcode and whether you have
          heating and hot water.
        </p>
        <p>
          <Link className="gg-text" href="/emergency-boiler-repair">
            Urgent repairs and overnight rates
          </Link>
        </p>
        <p>
          <Link className="gg-text" href="/boiler-repair#repair-cost">
            Estimate the labour cost of a visit
          </Link>
        </p>
      </section>
      {page.slug === "boiler-not-heating-water" && (
        <section className="seo-page__card">
          <h2>Could it be the hot water cylinder?</h2>
          <p>
            In one W9 home, the taps ran cold because of a plumbing fault at the
            tank. If you have a separate cylinder, mention it when you call so
            the team can arrange the right visit.
          </p>
          <Link className="gg-text" href="/gas-engineer-london#repair-w9">
            Read the London hot water repair example
          </Link>
        </section>
      )}
      <SeoFaqBlock faq={page.faq} />
      <SeoInternalLinks links={page.internalLinks || []} />
      <SeoCtaStrip company={company} cta={page.cta} />
    </SeoPageScaffold>
  );
};

export default ProblemPageTemplate;
