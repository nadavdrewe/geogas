import { gasSafe, registration } from "@/lib/companyRegistration";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { buildBusinessSchema } from "@/lib/seo/schema";
import SeoStructuredData from "@/components/seo/SeoStructuredData";
import Reviews from "@/components/site/Reviews";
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
  const company = buildSeoCompanyInfo(content);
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
            <Link href="/gas-engineer-london#london-repairs">
              See the team’s London repairs →
            </Link>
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
      <section className="gg-muted" id="company-details">
        <SeoStructuredData
          items={[
            buildBusinessSchema(company),
            {
              "@context": "https://schema.org",
              "@type": "AboutPage",
              url: company.siteUrl + path,
              name: "About " + company.name,
              mainEntity: { "@id": company.siteUrl + "/#business" },
            },
          ]}
        />
        <div className="gg-wrap gg-section gg-pair">
          <div>
            <span className="gg-label">Company details</span>
            <h2>{registration.name}</h2>
            <p>
              Registered in {registration.jurisdiction} on{" "}
              <time dateTime={registration.incorporated}>3 July 2014</time>.
              Company number {registration.number}.
            </p>
            <p>
              Registered office for correspondence
              <br />
              {registration.office}
            </p>
            <a className="gg-text" href={registration.record}>
              View our Companies House record ↗
            </a>
          </div>
          <div id="gas-safe">
            <span className="gg-label">Gas Safe Register</span>
            <h2>Check our registration</h2>
            <p>
              Our Gas Safe business number is <strong>{gasSafe.number}</strong>.
              On the register, select <strong>Check</strong> and enter this
              number. Look for Geo Gas Services London Ltd.
            </p>
            <p>
              When your engineer arrives, ask to see their Gas Safe ID card.
              Check the photo and expiry date, then look on the back for the
              type of work you need. Use their individual licence number to
              check the engineer online.
            </p>
            <div className="gg-area">
              <a href={gasSafe.register}>Open the Gas Safe Register ↗</a>
              <a href="https://www.hse.gov.uk/gas/gas-safe-register-check.htm">
                How to check a Gas Safe licence ↗
              </a>
              <Link href="/gas-engineer-london#home-pricing">
                Check London repair costs →
              </Link>
              <Link href="/contact#request">Request a home visit →</Link>
            </div>
          </div>
        </div>
      </section>
      <Reviews id="about-reputation" />
      <ComicStripSection />
      <div className="gg-work">
        <Blog />
      </div>
    </StandardPage>
  );
}
