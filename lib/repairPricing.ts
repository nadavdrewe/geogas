import type { PricingCategory, SiteContent } from "@/data/siteContent";

const pounds = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export const formatPence = (pence: number) => pounds.format(pence / 100);

// Work in whole pence and add a customer-supplied inclusive price only once.
export function quotedParts(input: string) {
  const amount = input.trim().replace(/^£\s*/, "");
  if (!/^(?:\d{1,6}|\d{1,3},\d{3})(?:\.\d{1,2})?$/.test(amount))
    return null;
  const [whole, fraction = ""] = amount.replace(",", "").split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function labour(hourlyPence: number, minutes: number, partsPence = 0) {
  const net = Math.round((hourlyPence * minutes) / 60);
  const vat = Math.round(net * 0.2);
  return {
    net: formatPence(net),
    vat: formatPence(vat),
    total: formatPence(net + vat),
    combined: formatPence(net + vat + partsPence),
  };
}

function hourlyPence(price: string) {
  const match = /^£(\d+(?:\.\d{1,2})?)\s*\+\s*VAT\s*\/\s*hour$/i.exec(
    price.trim(),
  );
  if (!match) return null;
  const pence = Math.round(Number(match[1]) * 100);
  return pence > 0 && Number.isSafeInteger(pence) ? pence : null;
}

// Only convert an explicit plus-VAT hourly rate. Leave fixed jobs and
// any unrecognised office wording exactly as published.
export function hourlyTotal(price: string) {
  const pence = hourlyPence(price);
  return pence ? labour(pence, 60).total.replace(/\.00$/, "") : null;
}

export function hourlyLabel(price: string) {
  const total = hourlyTotal(price);
  return total ? total + "/hour incl. VAT" : price;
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
    const pence = hourlyPence(price);
    if (!pence || !period.trim()) return null;
    bands.push({ period, pence });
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
    lowestPence: lowest.pence,
    first: labour(lowest.pence, 60).total.replace(/\.00$/, ""),
    extra: labour(lowest.pence, 15).total.replace(/\.00$/, ""),
    ninety: labour(lowest.pence, 90).total.replace(/\.00$/, ""),
  };
}
