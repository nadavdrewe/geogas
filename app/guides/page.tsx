import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import { StoryRow } from "@/components/comics/Connections";
import Intro from "@/components/site/Intro";
import { buildPageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";

import SeoSiteShell from "@/components/seo/SeoSiteShell";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { getSeoHubSections } from "@/lib/seo/content";
import { buildGuidesHubSchemas } from "@/lib/seo/schema";
import { getSiteContent } from "@/lib/siteContent";
import GuideIndex from "@/components/site/GuideIndex";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const company = buildSeoCompanyInfo(content);
  const guidesContent = content.guidesPage;
  return buildPageMetadata({
    ...sectionMetadata("guides", guidesContent),
    path: "/guides",
    siteName: company.name,
    siteUrl: company.siteUrl,
  });
}

const GuidesPage = async () => {
  const [sections, content] = await Promise.all([
    getSeoHubSections(),
    getSiteContent(),
  ]);
  const company = buildSeoCompanyInfo(content);
  return (
    <SeoSiteShell>
      <main className="seo-page seo-page--hub gg-content">
        <SeoStructuredData items={buildGuidesHubSchemas(company)} />
        <Intro
          pose="geo_hero"
          scene="guides"
          crumb="Guides"
          title="Heating &amp; gas"
          accent="guides"
          text="Find a repair, check prices or look up a boiler fault. Browse by topic or search for your area."
        />
        <GuideIndex
          sections={sections.map(({ title, description, pages }) => ({
            title,
            description,
            pages: pages.map(({ slug, linkTitle }) => ({ slug, linkTitle })),
          }))}
        >
          <StoryRow selection="guides" />
        </GuideIndex>
      </main>
    </SeoSiteShell>
  );
};

export default GuidesPage;
