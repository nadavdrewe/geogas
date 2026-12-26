import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import { SafetyNotice } from "@/components/site/Services";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";
import HelpAdviceContent from "@/components/containers/help/HelpAdviceContent";
import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/help-and-advice";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.helpAdvice;

  return buildPageMetadata({
    ...sectionMetadata("helpAdvice", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default function Page() {
  return (
    <StandardPage
      path={path}
      pose="matthew_normal"
      scene="boiler"
      crumb="Help & advice"
      title="Boiler help"
      accent="& advice"
      text="Find guidance on common heating issues and when to call a professional."
    >
      <SafetyNotice />
      <HelpAdviceContent />
    </StandardPage>
  );
}
