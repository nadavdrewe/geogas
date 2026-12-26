import { sectionMetadata } from "@/lib/seo/sectionMetadata";
import ProfileAnchor from "@/components/comics/ProfileAnchor";
import { issues, issuePath } from "@/lib/comics";
import Image from "next/image";
import Link from "@/components/site/SiteLink";
import {
  BRAND_VAN_IMAGE,
  SECOND_VAN_IMAGE,
  profileArt,
} from "@/lib/brandAssets";
import Blog from "@/components/containers/home/Blog";
import ComicStripSection from "@/components/containers/home/ComicStripSection";
import StandardPage from "@/components/site/StandardPage";
import type { Metadata } from "next";

import { getSiteContent } from "@/lib/siteContent";
import { buildPageMetadata } from "@/lib/seo/metadata";

const path = "/about";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const pageContent = content.pages.about;

  return buildPageMetadata({
    ...sectionMetadata("about", pageContent),
    path,
    siteUrl: content.global.siteUrl,
    siteName: content.global.companyName,
  });
}

export default async function Page() {
  const content = await getSiteContent();
  return (
    <StandardPage
      path={path}
      pose="aaron_hero"
      scene="rooftops"
      crumb="About us"
      title="Meet our"
      accent="Everyday Heroes"
      text="Meet the team behind our gas, heating and plumbing work in London and Sussex."
    >
      <section
        className="gg-wrap gg-section gg-pair gg-question-layout gg-about"
        id="about-team"
      >
        <div>
          <span className="gg-label">The team on our vans</span>
          <h2>From your first call to the visit</h2>
          <p>
            Our office team takes the details of the job and checks who can
            visit your area. On site, your engineer will investigate the fault
            and talk you through the options before you decide on a repair.
          </p>
          <div className="gg-area" id="about-cover">
            <Link href="/services">Find a service →</Link>
            <Link href="/contracts">Explore home cover →</Link>
            <Link href="#home-story">Explore the comics ↓</Link>
            <Link href="#home-gallery">Watch installation videos ↓</Link>
          </div>
          <div className="gg-vans">
            <Image
              src={BRAND_VAN_IMAGE}
              width={1536}
              height={1024}
              alt="Geo Gas van with the five-person crew on its red and gold wrap"
            />
            <Image
              src={SECOND_VAN_IMAGE}
              width={1128}
              height={497}
              alt="Second Geo Gas van with the five engineers in black caps"
            />
          </div>
        </div>
        <div className="gg-profiles" id="home-team">
          <ProfileAnchor />
          {content.home.team.members.map((member) => {
            const stories = issues.filter(
              (i) => i.hero.toLowerCase() === member.id,
            );
            return (
              <details key={member.id}>
                <summary>
                  <span className="gg-profile-picture">
                    <Image
                      width={540}
                      height={540}
                      alt=""
                      src={profileArt(member.imagePath)}
                    />
                  </span>
                  <span>
                    <strong>{member.name}</strong>
                    {member.role}
                  </span>
                </summary>
                <p>{member.shortProfile}</p>
                <p>{member.specialties.join(" · ")}</p>
                {stories.map((story) => (
                  <Link
                    key={story.slug}
                    id={"hero-" + story.art}
                    className="gg-text gg-story-link"
                    href={issuePath(story)}
                  >
                    Read issue {story.number} · {story.title} →
                  </Link>
                ))}
                <Link className="gg-text" href="/contact#request">
                  Contact the team →
                </Link>
              </details>
            );
          })}
        </div>
      </section>
      <section className="gg-muted" id="about-reputation">
        <div className="gg-wrap gg-section gg-pair">
          <div>
            <span className="gg-label">Customer feedback</span>
            <h2>Read our reviews</h2>
            <p>
              See what customers have said about our visits, repairs and
              service.
            </p>
          </div>
          <div className="gg-area">
            {content.global.reviewPlatforms.map((item) => (
              <a key={item.name} href={item.href}>
                {item.name} ↗
              </a>
            ))}
          </div>
        </div>
      </section>
      <ComicStripSection />
      <div className="gg-work">
        <Blog />
      </div>
    </StandardPage>
  );
}
