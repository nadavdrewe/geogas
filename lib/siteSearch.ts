import { repairCalculator } from "@/lib/repairSearch";
import { requestPath } from "@/components/site/jobs";
import { gasEnquiry } from "@/lib/gasEnquiry";
import { asksForGasSafeCheck, gasSafe } from "@/lib/companyRegistration";
import { issues, issuePath } from "@/lib/comics";
import { hourlyLabel } from "@/lib/repairPricing";
import { priceSections } from "@/lib/priceSections";
import { customerQuestions } from "@/lib/customerQuestions";
import type { SiteContent } from "@/data/siteContent";
import { getAllSeoPages } from "@/lib/seo/content";
import type { SeoPage } from "@/lib/seo/types";

export type SearchResult = {
  id: string;
  title: string;
  href: string;
  category: string;
  snippet: string;
  score: number;
};

type SearchEntry = Omit<SearchResult, "score"> & {
  keywords?: string[];
};

const seoCategoryLabel: Record<SeoPage["type"], string> = {
  service: "Service Page",
  location_service: "Location Page",
  problem: "Problem Guide",
  part_guide: "Part Guide",
  brand_service: "Brand Page",
  guide: "Guide",
};

const normalize = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^\w\s£/&-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const tokenize = (value: string): string[] =>
  Array.from(
    new Set(
      normalize(value)
        .split(" ")
        .map((token) => token.trim())
        .filter((token) => token.length > 1)
        .flatMap((token) => {
          const variants = [token];
          if (token.endsWith("ies") && token.length > 4) {
            variants.push(`${token.slice(0, -3)}y`);
          }
          if (token.endsWith("es") && token.length > 4) {
            variants.push(token.slice(0, -2));
          }
          if (token.endsWith("s") && token.length > 3) {
            variants.push(token.slice(0, -1));
          }
          if (token.endsWith("ing") && token.length > 5) {
            variants.push(token.slice(0, -3));
          }
          return variants;
        }),
    ),
  );

const truncate = (value: string, length = 180): string => {
  if (value.length <= length) return value;
  return `${value.slice(0, length).trimEnd()}...`;
};

const toAnchorSlug = (value: string): string =>
  value
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const buildSeoEntries = (pages: SeoPage[]): SearchEntry[] => {
  return pages
    .filter((page) => !page.noindex)
    .map((page) => {
      const typeKeywords =
        page.type === "guide"
          ? [page.targetKeyword, page.guideKey]
          : page.type === "brand_service"
            ? [page.brand, page.serviceKey, page.primaryLocation]
            : page.type === "service"
              ? [page.serviceKey, page.primaryLocation]
              : page.type === "location_service"
                ? [page.serviceKey, page.location]
                : page.type === "problem"
                  ? [page.problemKey]
                  : [page.partKey];

      const areaKeywords =
        page.type === "service" || page.type === "brand_service"
          ? page.areasCovered
          : page.type === "location_service"
            ? page.nearbyAreas
            : [];

      const snippetParts = [
        page.intro,
        page.pricingGuidance,
        page.localProof,
        page.sections[0]?.heading,
      ].filter(Boolean);

      const keywords = [
        ...(page.slug === "boiler-repair"
          ? [
              "boiler repair cost",
              "boiler repair calculator",
              "repair estimate",
            ]
          : []),
        page.linkTitle,
        page.metaTitle,
        page.h1,
        ...typeKeywords,
        ...areaKeywords,
        ...page.sections.slice(0, 3).map((section) => section.heading),
        ...page.faq.slice(0, 3).map((item) => item.question),
      ].filter(
        (value): value is string =>
          typeof value === "string" && value.trim().length > 0,
      );

      return {
        id: `seo-${page.slug}`,
        title: page.h1,
        href: `/${page.slug}`,
        category: seoCategoryLabel[page.type],
        snippet: snippetParts.join(" "),
        keywords,
      };
    });
};

const buildEntries = async (content: SiteContent): Promise<SearchEntry[]> => {
  const entries: SearchEntry[] = [
    {
      id: "plumbing-enquiry",
      title: "Request a plumber",
      href: requestPath("plumbing"),
      category: "Service",
      snippet: "Tell us about the leaking pipe, dripping tap or faulty toilet and give us your postcode.",
      keywords: ["plumbers", "plumbing"],
    },
    {
      id: "supplier-guide",
      title: "Who is my gas supplier in London?",
      href: "/gas-supplier-london",
      category: "Guide",
      snippet:
        "Find the energy company that bills your home. Contact them about your gas meter, a blank display, a missing reading or a top-up problem.",
      keywords: [
        "who supplies my gas",
        "find my supplier",
        "energy bills",
        "MPRN",
        "meter serial number",
        "communal heating",
        "heating included in rent",
        "flat not listed",
        "moving home",
        "postcode lookup",
        "gas supplier London",
        "meter number",
        "tariffs",
        "gas tariff calculator",
        "compare gas tariffs",
        "unit rate standing charge",
        "meter handover sheet",
      ],
    },
    {
      id: "page-london",
      title: "Gas repairs and engineers in London",
      href: "/gas-engineer-london",
      category: "Location Page",
      snippet:
        "Gas appliance and pipework repairs, call-out rates and what to do if an engineer has turned off your gas.",
      keywords: [
        "London",
        "Camden",
        "Islington",
        "Hackney",
        "Gas Safe",
        "gas engineer London",
        "gas repair London",
        "gas repairs London",
        "gas repairs in London",
        "gas repair cost",
        "gas repair calculator",
        "gas engineer call out charge",
        "gas repair estimate",
        "gas appliance repair",
        "gas pipework repair",
        "gas turned off",
        "gas capped off",
        "repair after gas safety check",
        "CP12 defect",
        "gas safety record fault",
        "gas appliance isolated",
        "gas warning notice",
        "gas disconnected",
      ],
    },
    {
      id: "page-home",
      title: "Home",
      href: "/",
      category: "Page",
      snippet:
        "Geo Gas homepage with services, pricing overview, contracts, FAQs, contact form and chatbot.",
      keywords: ["homepage", "main page", "chatbot", "contact"],
    },
    {
      id: "page-comics",
      title: "Everyday Heroes comics",
      href: "/comics",
      category: "Page",
      snippet:
        "Choose a Geo Gas adventure, read one panel at a time or print a comic strip.",
      keywords: [
        "cartoons",
        "superheroes",
        "stories",
        "comic book",
        "comic strips",
      ],
    },
    ...issues.map((issue) => ({
      id: "comic-" + issue.slug,
      title: issue.title,
      href: issuePath(issue),
      category: "Comic",
      snippet: issue.blurb,
      keywords: ["comic", "issue " + issue.number],
    })),
    {
      id: "page-about",
      title: "About Geo Gas Services",
      href: "/about",
      category: "Page",
      snippet:
        "Company overview, contract rescue brochure summary, founder message and customer reputation details.",
      keywords: ["about", "founder", "aaron stewart", "reputation"],
    },
    {
      id: "page-services",
      title: "Services",
      href: "/services",
      category: "Page",
      snippet:
        "Gas, boiler, plumbing and drainage services including call-outs, inspections and installation support.",
      keywords: ["boiler repair", "plumbing", "drainage", "landlord checks"],
    },
    {
      id: "page-contracts",
      title: "Home Service Contracts",
      href: "/contracts",
      category: "Page",
      snippet:
        "GEO Starter and GEO Complete cover, contract benefits, exclusions and terms highlights.",
      keywords: ["contracts", "cover", "home rescue", "starter", "complete"],
    },
    {
      id: "page-pricing",
      title: "Price list and hourly rates",
      href: "/pricing",
      category: "Page",
      snippet:
        "Compare hourly rates including VAT, estimate London gas repair labour or find servicing and installation prices.",
      keywords: ["pricing", "cost", "rates", "call-out", "quote"],
    },
    {
      id: "page-faq",
      title: "FAQ",
      href: "/faq",
      category: "Page",
      snippet:
        "Frequently asked questions about contracts, call-outs, annual boiler service and exclusions.",
      keywords: ["faq", "questions", "answers", "helpline", "response time"],
    },
    {
      id: "page-help-advice",
      title: "Help & Advice",
      href: "/help-and-advice",
      category: "Page",
      snippet:
        "Boiler troubleshooting advice for pressure, controls, noise, power and cold radiators.",
      keywords: ["help", "advice", "boiler problems", "troubleshooting"],
    },
    {
      id: "page-contact",
      title: "Contact",
      href: "/contact",
      category: "Page",
      snippet:
        "Book a call-out or request a quote, direct contact numbers, operating locations and contact hours.",
      keywords: ["contact", "phone", "email", "locations", "hours"],
    },
    {
      id: "contact-hours",
      title: "Contact Hours",
      href: "/contact",
      category: "Contact Info",
      snippet: `${content.home.contact.contactHours.regularDays} ${content.home.contact.contactHours.regularHours}. ${content.home.contact.contactHours.emergency}.`,
      keywords: [
        "opening hours",
        "business hours",
        "opening times",
        "emergency",
      ],
    },
    {
      id: "contact-locations",
      title: "Operating Locations",
      href: "/contact",
      category: "Contact Info",
      snippet: `Geo Gas operates in ${content.home.contact.operatingLocations}.`,
      keywords: ["areas", "coverage", "service area", "london", "sussex"],
    },
    {
      id: "contracts-pricing-notice",
      title: "Contract Pricing Notice",
      href: "/pricing",
      category: "Pricing",
      snippet: content.contractsPage.currentPricingNotice,
      keywords: ["contract pricing", "current rates", "prices"],
    },
  ];

  content.home.services.cards.forEach((card, index) => {
    entries.push({
      id: `service-card-${index}`,
      title: card.title,
      href: /^\/[a-z0-9-]+$/.test(card.linkHref) ? card.linkHref : "/services",
      category: "Service",
      snippet: `${card.kicker}. ${card.description}`,
      keywords: [card.title, card.kicker],
    });
  });

  customerQuestions(content).forEach((item, index) => {
    entries.push({
      id: `faq-item-${index}`,
      title: item.question,
      href: `/faq#faq-item-${item.number}`,
      category: "FAQ",
      snippet: item.answer,
      keywords: ["faq", "question", item.number],
    });
  });

  content.contractsPage.packageBenefits.slice(0, 12).forEach((item, index) => {
    entries.push({
      id: `contract-benefit-${index}`,
      title: `Contract Benefit: ${item}`,
      href: "/contracts",
      category: "Contracts",
      snippet: item,
      keywords: ["contract benefit", "cover", "included"],
    });
  });

  content.contractsPage.annualServiceChecks
    .slice(0, 10)
    .forEach((item, index) => {
      entries.push({
        id: `service-check-${index}`,
        title: `Annual Service Check: ${item}`,
        href: "/contracts#contract-exclusions",
        category: "Service",
        snippet: `Included in annual boiler service checks: ${item}.`,
        keywords: ["annual service", "boiler service", "check"],
      });
    });

  content.contractsPage.sharedExclusions.slice(0, 10).forEach((item, index) => {
    entries.push({
      id: `contract-exclusion-${index}`,
      title: `Contract Exclusion: ${item}`,
      href: "/contracts",
      category: "Contracts",
      snippet: item,
      keywords: ["excluded", "exclusion", "not covered"],
    });
  });

  content.contractsPage.termsHighlights.slice(0, 8).forEach((item, index) => {
    entries.push({
      id: `terms-highlight-${index}`,
      title: `Terms Highlight: ${item}`,
      href: "/contracts",
      category: "Contracts",
      snippet: item,
      keywords: ["terms", "conditions", "contract"],
    });
  });

  content.contractsPage.packages.forEach((pkg, index) => {
    entries.push({
      id: `contract-package-${index}`,
      title: pkg.name,
      href: "/contracts",
      category: "Contracts",
      snippet: `${pkg.subtitle} ${pkg.monthlyFrom}`,
      keywords: ["starter", "complete", "monthly", "contract cover"],
    });
  });

  content.contractsPage.faq.forEach((faq, index) => {
    entries.push({
      id: `contracts-faq-${index}`,
      title: faq.question,
      href: "/contracts",
      category: "Contracts FAQ",
      snippet: faq.answer,
      keywords: ["contracts faq", "contracts", "pricing", "cover"],
    });
  });

  content.pricingPage.hourlyCategories.forEach((category, index) => {
    entries.push({
      id: `pricing-hourly-${index}`,
      title: `${category.title} Hourly Rates`,
      href: "/pricing#callout-rates",
      category: "Pricing",
      snippet: category.rates
        .map((rate) => `${rate.period}: ${hourlyLabel(rate.price)}`)
        .join(" | "),
      keywords: [category.title, "hourly rates", "pricing", "call-out"],
    });
  });

  for (const section of priceSections(content.pricingPage)) {
    section.items.forEach((item, index) => {
      entries.push({
        id: `pricing-${section.id}-${index}`,
        title: item.label,
        href: "/pricing#" + section.id,
        category: "Pricing",
        snippet: `${item.label}: ${item.value}`,
        keywords: [item.label, item.value, "pricing", "cost", "quote"],
      });
    });
  }

  content.helpAdvicePage.items.forEach((item, index) => {
    entries.push({
      id: `help-advice-${index}`,
      title: item.title,
      href: `/help-and-advice#help-advice-${toAnchorSlug(item.title)}`,
      category: "Help & Advice",
      snippet: item.body,
      keywords: ["boiler", "help", "advice", "troubleshooting"],
    });
  });

  entries.push(...buildSeoEntries(await getAllSeoPages()));

  return entries;
};

// Local modifiers alone do not identify a boiler brand or a borough.
// Keep specific terms so a named appliance, area or urgent job wins.
const serviceDestination = (query: string, entries: SearchEntry[]) => {
  const subject = query
    .replace(/-/g, " ")
    .replace(/\b(?:local|near me|in|greater|the)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (/\btrvs?\b/.test(subject)) return "/thermostatic-radiator-valve";
  if (/\bprv\b/.test(subject)) return "/pressure-relief-valve";
  const area = subject.match(/\b(camden|hackney|islington)\b/)?.[1];
  const service = subject
    .replace(/\b(?:london|sussex|camden|hackney|islington)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const localPage = (slug: string) => {
    const local = "/" + slug + "-" + area;
    return area && entries.some((entry) => entry.href === local)
      ? local
      : "/" + slug;
  };
  if (/^(?:gas )?boiler repairs?$/.test(service)) return localPage("boiler-repair");
  if (/^(?:gas )?boiler servic(?:es?|ing)$/.test(service))
    return localPage("boiler-service");
  if (/^(?:emergency|urgent) boiler repairs?$/.test(service))
    return localPage("emergency-boiler-repair");
  if (/^plumb(?:ers?|ing)$/.test(service)) return requestPath("plumbing");
  if (/^gas (?:repairs?|engineers?)$/.test(service))
    return !area && /\blondon\b/.test(subject)
      ? "/gas-engineer-london"
      : localPage("gas-engineer");
};

const scoreEntry = (
  entry: SearchEntry,
  query: string,
  tokens: string[],
): number => {
  const haystack = normalize(
    [entry.title, entry.snippet, ...(entry.keywords ?? [])].join(" "),
  );
  const title = normalize(entry.title);
  let score = 0;

  if (!query) return 0;
  // Prefer the actual service destination over summaries and related guides.
  const route = entry.href.slice(1).replace(/-/g, " ");
  if (route === query || route + "s" === query) score += 24;
  if (entry.id.startsWith("seo-") && title.includes(query)) score += 3;
  if (entry.id === "page-london" && /gas engineers? (in )?london/.test(query))
    score += 24;
  if (
    entry.id === "supplier-guide" &&
    /\b(suppliers?|supplies my gas|mprn)\b/.test(query)
  )
    score += 24;
  if (title.includes(query)) score += 12;
  if (haystack.includes(query)) score += 8;
  if (
    entry.href === "/services" &&
    /(boiler|plumb|drain|service|repair|install)/.test(query)
  ) {
    score += 1;
  }
  if (
    entry.href === "/contracts" &&
    /(contract|cover|terms|exclude|included?)/.test(query)
  ) {
    score += 1;
  }
  if (
    entry.href === "/pricing" &&
    /(price|pricing|rate|cost|quote)/.test(query)
  ) {
    score += 1;
  }
  if (query === "boiler" || query === "boilers") {
    if (entry.href === "/boiler-repair") score += 30;
    if (entry.href === "/boiler-service") score += 26;
    if (entry.href === "/boiler-installation") score += 22;
  }
  if (
    /^(prices?|price list|pricelist|price txt|pricing|rates|costs|call[- ]out rates)$/.test(query) &&
    entry.id === "page-pricing"
  )
    score += 32;
  if (score && entry.category === "Page") score += 1;

  for (const token of tokens) {
    if (title.includes(token)) score += 5;
    if (haystack.includes(token)) score += token.length >= 5 ? 3 : 2;
  }

  return score;
};

const dedupeAndDiversify = (results: SearchResult[]): SearchResult[] => {
  const seenExact = new Set<string>();
  const titleCount = new Map<string, number>();
  const hrefCount = new Map<string, number>();
  const finalResults: SearchResult[] = [];

  for (const result of results) {
    const exactKey = `${result.href}::${normalize(result.title)}::${normalize(result.snippet)}`;
    if (seenExact.has(exactKey)) continue;
    seenExact.add(exactKey);

    const titleKey = normalize(result.title);
    const titleSeen = titleCount.get(titleKey) ?? 0;
    if (titleSeen >= 2) continue;

    const hrefSeen = hrefCount.get(result.href) ?? 0;
    const service = ["Service", "Service Page", "Location Page", "Brand Page"];
    const hrefLimit = service.includes(result.category)
      ? 1
      : result.category === "Page"
        ? 4
        : 8;
    if (hrefSeen >= hrefLimit) continue;

    titleCount.set(titleKey, titleSeen + 1);
    hrefCount.set(result.href, hrefSeen + 1);
    finalResults.push(result);
  }

  return finalResults;
};

export const searchSiteContent = async (
  queryInput: string,
  content: SiteContent,
): Promise<SearchResult[]> => {
  const query = normalize(queryInput);
  if (!query) return [];

  const tokens = tokenize(queryInput);
  const entries = await buildEntries(content);

  const intent = gasEnquiry(query);
  const repairQuery = query.replace(/[-/]+/g, " ");
  const afterCheck =
    (/\b(?:cp ?12|gas safety (?:checks?|records?|certificates?|inspections?))\b/.test(repairQuery) &&
      /\b(?:faults?|defects?|fail(?:ed|ure)?|repairs?|remedial|unsafe|follow up|isolated|switched off)\b/.test(repairQuery)) ||
    /\brepair follow up sheet\b/.test(repairQuery);
  const estimate = repairCalculator(query);
  if (!intent && afterCheck) {
    entries.unshift({
      id: "cp12-repair",
      title: "Repairs after a landlord gas safety check (CP12)",
      href: "/gas-engineer-london#after-gas-safety-check",
      category: "Guide",
      snippet:
        "Check what still needs fixing, download the printable repair follow-up sheet and arrange a London visit.",
    });
  } else if (!intent && asksForGasSafeCheck(query)) {
    entries.unshift({
      id: "gas-safe-check",
      title: "Check our Gas Safe registration",
      href: gasSafe.instructions,
      category: "Page",
      snippet: `Look up business number ${gasSafe.number} for Geo Gas Services London Ltd and check your engineer’s individual licence.`,
    });
  } else if (!intent && estimate) {
    entries.unshift({
      id: "repair-estimate",
      title: estimate.title,
      href: "/" + estimate.slug + estimate.anchor,
      category: "Guide",
      snippet: "Compare call-out times and add a parts quote to the estimated labour cost including VAT.",
    });
  }
  if (intent === "follow-up") {
    entries.unshift({
      id: "gas-follow-up",
      title: "After an engineer turns off your gas",
      href: "/gas-engineer-london#gas-turned-off",
      category: "Guide",
      snippet:
        "Leave the supply off. Check the report to see whether the gas network, your supplier or a Gas Safe registered engineer should handle the repair.",
    });
  }
  const preferred = serviceDestination(query, entries);
  if (/^gas (?:cooker|hob) (?:fitters?|installation|fitting)(?: near me| in london| london)?$/.test(query)) {
    entries.unshift({
      id: "appliance-enquiry",
      title: "Ask about fitting a gas cooker or hob",
      href: requestPath("gas-engineer"),
      category: "Service",
      snippet: "Send the appliance model and postcode so the team can confirm whether they can take on the job.",
    });
  }
  const rankedResults = entries
    .map((entry) => ({
      ...entry,
      score:
        scoreEntry(entry, query, tokens) +
        (entry.id === "appliance-enquiry" || entry.href === preferred ? 40 : 0) +
        (entry.id === "gas-follow-up" ||
        entry.id === "repair-estimate" ||
        entry.id === "cp12-repair" ||
        entry.id === "gas-safe-check" ||
        (intent === "meter" && entry.id === "supplier-guide")
          ? 100
          : 0),
      snippet: truncate(entry.snippet),
    }))
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.href.localeCompare(b.href) ||
        a.title.length - b.title.length ||
        a.title.localeCompare(b.title),
    );

  return dedupeAndDiversify(rankedResults).slice(0, 24);
};
