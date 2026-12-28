// Companies House 09115378, incorporation and AD01 of 6 July 2024.
// The filing repeats the street name. Show it once in the postal address.
// This is a registered office, never a location for call-outs or a map pin.
export const registration = {
  name: "Geo Gas Services London Limited",
  number: "09115378",
  jurisdiction: "England and Wales",
  incorporated: "2014-07-03",
  office: "64 Star Street, London, England, W2 1QG",
  record:
    "https://find-and-update.company-information.service.gov.uk/company/09115378",
} as const;

// Verified by trading name and business number on the Gas Safe Register,
// 28 December 2026. Individual engineers have their own licence numbers.
export const gasSafe = {
  number: "526079",
  register:
    "https://www.gassaferegister.co.uk/find-an-engineer-or-check-the-register/",
  instructions: "/about#gas-safe",
} as const;

export function asksForGasSafeCheck(question: string) {
  const text = question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  if (text === gasSafe.number) return true;
  return (
    /\bgas ?safe\b/.test(text) &&
    (/\b(?:register|registration|id|licen[cs]e|verify|credentials)\b/.test(
      text,
    ) ||
      /\bgas ?safe (?:business |reg )?(?:number|no)\b/.test(text) ||
      /\b(?:are you|is geo ?gas|check (?:my|your|the) engineer)\b/.test(text) ||
      /^(?:gas ?safe|gas ?safe registered)$/.test(text))
  );
}
