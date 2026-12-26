import { buildPageMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SeoPageRenderer from "@/components/seo/SeoPageRenderer";
import SeoSiteShell from "@/components/seo/SeoSiteShell";
import { buildSeoCompanyInfo } from "@/lib/seo/company";
import { getAllSeoPages, getSeoPageBySlug } from "@/lib/seo/content";
import { requestPath } from "@/components/site/jobs";
import { getSiteContent } from "@/lib/siteContent";

type SeoPageRouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const pages = await getAllSeoPages();
  return pages.map((page) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({
  params,
}: SeoPageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getSeoPageBySlug(slug);

  if (!page) {
    return {};
  }

  const content = await getSiteContent();
  const company = buildSeoCompanyInfo(content);
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: "/" + page.slug,
    siteUrl: company.siteUrl,
    siteName: company.name,
    noindex: page.noindex,
  });
}

const SeoPageRoute = async ({ params }: SeoPageRouteProps) => {
  const { slug } = await params;
  const [page, content] = await Promise.all([
    getSeoPageBySlug(slug),
    getSiteContent(),
  ]);

  if (!page) {
    notFound();
  }

  const company = buildSeoCompanyInfo(content);
  const job =
    page.type === "service" || page.type === "location_service"
      ? page.serviceKey
      : page.parentServiceSlug;
  const linkedPage =
    page.cta.primaryHref === "/contact"
      ? { ...page, cta: { ...page.cta, primaryHref: requestPath(job ?? "") } }
      : page;

  return (
    <SeoSiteShell>
      <SeoPageRenderer company={company} page={linkedPage} />
    </SeoSiteShell>
  );
};

export default SeoPageRoute;
