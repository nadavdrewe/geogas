import type { PricingCategory } from "@/data/siteContent";

export function needsConfirmation(category: PricingCategory) {
  return (
    /plumbing/i.test(category.title) &&
    category.rates.some((r) => r.period === "12am - 6am") &&
    !category.rates.some((r) => r.period.startsWith("6am"))
  );
}
