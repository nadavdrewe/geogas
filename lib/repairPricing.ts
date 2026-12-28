import type { PricingCategory, SiteContent } from "@/data/siteContent";

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export function labour(hourlyPence: number, minutes: number) {
  const net = Math.round((hourlyPence * minutes) / 60);
  const vat = Math.round(net * 0.2);
  return {
    net: pounds.format(net / 100),
    vat: pounds.format(vat / 100),
    total: pounds.format((net + vat) / 100),
  };
}

// Never estimate from a rate card with unknown terms, units or VAT treatment.
export function hourlyBands(
  category: PricingCategory | undefined,
  terms: string,
) {
  if (
    !category?.rates.length ||
    !/minimum one hour, then billed in 15-minute intervals/i.test(terms)
  )
    return null;
  const bands = [];
  for (const { period, price } of category.rates) {
    const match = /^£(\d+(?:\.\d{1,2})?)\s*\+\s*VAT\s*\/\s*hour$/i.exec(
      price.trim(),
    );
    if (!match || !period.trim() || Number(match[1]) <= 0) return null;
    bands.push({ period, pence: Math.round(Number(match[1]) * 100) });
  }
  return bands;
}

export function londonRates(pricing: SiteContent["pricingPage"]) {
  const bands = hourlyBands(
    pricing.hourlyCategories.find((c) => /gas|boiler/i.test(c.title)),
    pricing.description,
  );
  if (!bands) return null;
  const lowest = bands.reduce((a, b) => (a.pence <= b.pence ? a : b));
  return {
    bands,
    period: lowest.period,
    first: labour(lowest.pence, 60).total.replace(/\.00$/, ""),
    extra: labour(lowest.pence, 15).total.replace(/\.00$/, ""),
    ninety: labour(lowest.pence, 90).total.replace(/\.00$/, ""),
  };
}
