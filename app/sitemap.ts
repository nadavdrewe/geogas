import { issues, issuePath } from "@/lib/comics";
import type { MetadataRoute } from "next";
import { getAllSeoPages } from "@/lib/seo/content";
import { getSiteContent } from "@/lib/siteContent";

const routes = [
  "/",
  "/about",
  "/comics",
  ...issues.map(issuePath),
  "/services",
  "/gas-engineer-london",
  "/gas-supplier-london",
  "/contracts",
  "/pricing",
  "/faq",
  "/contact",
  "/help-and-advice",
  "/guides",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [content, pages] = await Promise.all([
    getSiteContent(),
    getAllSeoPages(),
  ]);
  const paths = new Set([
    ...routes,
    ...pages.filter((page) => !page.noindex).map((page) => "/" + page.slug),
  ]);
  return Array.from(paths, (path) => ({
    url: new URL(path, content.global.siteUrl).href,
  }));
}
