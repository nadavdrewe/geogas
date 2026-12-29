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
  // Date of the substantive repair content update, never the time of a rebuild.
  const updated = [
    "/gas-supplier-london",
    "/about",
    "/gas-engineer-camden",
    "/gas-engineer-hackney",
    "/gas-engineer-islington",
    "/boiler-repair-camden",
    "/boiler-repair-hackney",
    "/boiler-repair-islington",
    "/boiler-service-camden",
    "/boiler-service-islington",
    "/emergency-boiler-repair-camden",
    "/emergency-boiler-repair-islington",
    "/gas-safety-certificate-camden",
    "/gas-safety-certificate-hackney",
    "/gas-safety-certificate-islington",
    "/landlord-gas-safety-certificate-camden",
    "/landlord-gas-safety-certificate-islington",
    "/baxi-boiler-repair",
    "/glow-worm-boiler-repair",
    "/ideal-boiler-repair",
    "/vaillant-boiler-repair",
    "/worcester-bosch-boiler-repair",
    "/boiler-pressure-dropping",
    "/boiler-keeps-losing-pressure",
    "/boiler-making-noise",
    "/boiler-leaking-water",
    "/boiler-not-heating-water",
    "/boiler-not-igniting",
    "/boiler-reset-button-not-working",
    "/radiators-not-heating-up",
    "/gas-pressure-regulator",
  ];
  const dates = new Map<string, string>();
  for (const path of updated) dates.set(path, "2026-12-28");
  for (const slug of [
    "boiler-diverter-valve",
    "boiler-expansion-vessel",
    "pressure-relief-valve",
    "thermostatic-radiator-valve",
    "boiler-thermostat",
  ])
    dates.set("/" + slug, "2026-12-29");
  dates.set("/gas-engineer", "2026-12-29");
  dates.set("/boiler-repair", "2026-12-29");
  dates.set("/emergency-boiler-repair", "2026-12-29");
  dates.set("/", "2026-12-29");
  dates.set("/guides", "2026-12-29");
  dates.set("/faq", "2026-12-29");
  dates.set("/pricing", "2026-12-29");
  dates.set("/gas-engineer-london", "2026-12-29");
  dates.set("/gas-safety-certificate", "2026-12-29");
  dates.set("/landlord-gas-safety-certificate", "2026-12-29");
  return Array.from(paths, (path) => ({
    lastModified: dates.get(path),
    url: new URL(path, content.global.siteUrl).href,
  }));
}
