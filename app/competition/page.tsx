import "@/public/icons/css/all.min.css";
import { competitionCampaigns } from "@/components/competition/campaigns";
import { getActiveCompetitionPhase } from "@/lib/competitionCampaign";
import Image from "next/image";
import type { Metadata } from "next";
import CompetitionEntryForm from "@/components/competition/CompetitionEntryForm";
import FooterTwo from "@/components/layout/footer/FooterTwo";
import HeaderTwo from "@/components/layout/header/HeaderTwo";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getSiteContent } from "@/lib/siteContent";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const campaign = competitionCampaigns[getActiveCompetitionPhase()];

  return buildPageMetadata({
    title: campaign.title + " | Geo Gas Services",
    description: campaign.intro,
    path: "/competition",
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

const CompetitionPage = () => {
  const campaign = competitionCampaigns[getActiveCompetitionPhase()];
  return (
    <>
      <HeaderTwo />
      <main className="competition-page">
        <section className="competition-page__hero section-padding-three">
          <div className="container">
            <div className="competition-page__grid">
              <Image
                src={campaign.image}
                width={1254}
                height={1254}
                alt={campaign.alt}
                preload
                className="competition-gallery__image"
              />
              <div className="competition-page__entry">
                <p className="competition-page__eyebrow">
                  Geo Gas Services competition · {campaign.label}
                </p>
                <h1>{campaign.title}</h1>
                <p className="competition-page__intro">{campaign.intro}</p>
                <ul className="competition-page__steps">
                  <li>Complete the short entry form below.</li>
                  <li>
                    Follow, like and comment <strong>HERO</strong> on the
                    competition post.
                  </li>
                  <li>We’ll contact the winner using the details supplied.</li>
                </ul>
                <CompetitionEntryForm source="competition-page" />
                <p className="competition-page__terms">
                  Terms and eligibility apply.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <FooterTwo />
    </>
  );
};

export default CompetitionPage;
