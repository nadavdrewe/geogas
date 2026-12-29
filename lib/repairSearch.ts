// Only match repair estimates. Leave supply, tariff and home cover queries
// with their own guides. Emergency and meter handling take precedence.
export function repairCalculator(query: string) {
  const words = query.toLowerCase().replace(/[^a-z0-9&]+/g, " ");
  if (
    !/\b(?:parts? (?:and|&) labour|labour (?:and|&) parts?|calculator)\b/.test(
      words,
    ) ||
    !/\b(?:boilers?|repairs?|parts?|gas engineers?)\b/.test(words) ||
    /\b(?:cover|tariffs?|bills?|suppliers?|contract|meter|service|installation|energy|consumption|usage|replacement boiler)\b/.test(
      words,
    )
  )
    return;
  return /\bboilers?\b/.test(words)
    ? {
        slug: "boiler-repair",
        anchor: "#repair-cost",
        title: "Boiler repair cost calculator",
      }
    : {
        slug: "gas-engineer-london",
        anchor: "#repair-estimate",
        title: "London gas repair cost calculator",
      };
}
