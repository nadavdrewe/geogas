import { isLondonGasPage } from "@/lib/seo/visit";
import { isJob, type JobKey } from "@/components/site/jobs";

// Only a known service slug can go into the visit URL. Never include chat text.
export function serviceForQuestion(
  question: string,
  page = "",
): JobKey | undefined {
  const q = question.toLowerCase();
  if (
    /home cover|cover plans?|geo starter|geo complete|home rescue|\bclaims?\b|\b(?:plan|contract|policy)\b.{0,26}\b(?:include|cover|exclude|limit)|\b(?:drain(?:age|s)?|plumbing|boiler|heating) cover\b/.test(
      q,
    )
  ) {
    if (/starter/.test(q) && !/complete/.test(q)) return "geo-starter";
    if (/complete/.test(q) && !/starter/.test(q)) return "geo-complete";
    return "contracts";
  }
  if (
    /cp ?12|landlord.{0,25}(?:check|inspection|certificat|gas safety|bundle)/.test(
      q,
    )
  )
    return "landlord-gas-safety-certificate";
  if (/gas safety (?:check|certificate|inspection)/.test(q))
    return "gas-safety-certificate";
  if (/boiler serv|servic(?:e|ing) (?:my |a |the |our )?boiler/.test(q))
    return "boiler-service";
  if (/\bboiler thermostat\b/.test(q)) return "boiler-repair";
  if (
    /boiler.{0,16}(?:install|swap|replac|conver)|(?:new|replac\w*|install\w*) (?:a |my |the |combi )*boiler/.test(
      q,
    )
  )
    return "boiler-installation";
  if (/\bdrain|blocked (?:sink|toilet|sewer)/.test(q)) return "drains";
  if (/\bplumb|burst pipe|leaking tap|water leak|toilet/.test(q))
    return "plumbing";
  if (/carpentr|building works/.test(q)) return "building";
  if (
    /no (heating|hot water)|boiler (?:has )?(?:stopped|broken|not working)|urgent boiler/.test(
      q,
    )
  )
    return "emergency-boiler-repair";
  if (
    /boiler.{0,22}(?:repair|fault|error|pressure|leak|breakdown)|(?:repair|fix) (?:my |the |a )?boiler/.test(
      q,
    )
  )
    return "boiler-repair";
  if (
    /\bgas (?:repairs?|engineers?|appliances?|pipes?|pipework|work|hobs?|cookers?)\b/.test(
      q,
    )
  ) {
    const london =
      /\b(?:london|camden|islington|hackney)\b/.test(q) ||
      serviceForPage(page) === "gas-engineer-london" ||
      page === "gas-supplier-london";
    return london &&
      !/\b(?:sussex|brighton|hove|eastbourne|hastings|worthing|crawley)\b/.test(
        q,
      )
      ? "gas-engineer-london"
      : "gas-engineer";
  }
}

export function serviceForPage(page: string) {
  if (isLondonGasPage(page)) return "gas-engineer-london";
  const base = page.replace(/-(camden|islington|hackney)$/, "");
  return isJob(base) ? base : undefined;
}
