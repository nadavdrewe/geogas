import type { SeoPage } from "./types";

export function isLondonGasPage(slug: string) {
  return /^gas-engineer-(camden|islington|hackney)$/.test(slug);
}

export function visitService(page: SeoPage) {
  if (
    page.type === "location_service" &&
    page.serviceKey === "gas-engineer" &&
    isLondonGasPage(page.slug)
  ) {
    return "gas-engineer-london";
  }
  return page.type === "service" || page.type === "location_service"
    ? page.serviceKey
    : page.parentServiceSlug;
}
