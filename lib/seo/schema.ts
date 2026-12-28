import { gasSafe, registration } from "@/lib/companyRegistration";
import { SeoCompanyInfo } from "@/lib/seo/company";
import { SeoFaqItem, SeoPage } from "@/lib/seo/types";

const absoluteUrl = (href: string, company: SeoCompanyInfo) => {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return href;
  }

  return `${company.siteUrl}${href}`;
};

const buildFaqSchema = (faq: SeoFaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

export const buildBreadcrumbs = (
  company: SeoCompanyInfo,
  trail: { name: string; path: string }[],
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map(
    ({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path, company),
    }),
  ),
});

const buildBreadcrumbSchema = (page: SeoPage, company: SeoCompanyInfo) =>
  buildBreadcrumbs(company, [
    page.type === "location_service"
      ? { name: "London", path: "/gas-engineer-london" }
      : page.type === "service"
        ? { name: "Services", path: "/services" }
        : { name: "Guides", path: "/guides" },
    { name: page.h1, path: "/" + page.slug },
  ]);

export const buildBusinessSchema = (company: SeoCompanyInfo) => ({
  "@context": "https://schema.org",
  "@type": "HVACBusiness",
  "@id": company.siteUrl + "/#business",
  name: company.name,
  legalName: registration.name,
  hasCertification: {
    "@type": "Certification",
    name: "Gas Safe business registration",
    certificationIdentification: gasSafe.number,
    issuedBy: {
      "@type": "Organization",
      name: "Gas Safe Register",
      url: "https://www.gassaferegister.co.uk/",
    },
  },
  identifier: {
    "@type": "PropertyValue",
    propertyID: "UK Companies House",
    value: registration.number,
    url: registration.record,
  },
  logo: company.siteUrl + "/img/geologowhite.png",
  url: company.siteUrl,
  telephone: company.londonOfficePhoneHref.replace("tel:", ""),
  email: company.email,
  areaServed: Array.from(
    new Set([
      ...company.serviceAreas.filter((area) => area !== "London and Sussex"),
      "London",
      "Sussex",
      "Hackney",
    ]),
  ),
  sameAs: [...company.profiles, registration.record],
  image: company.siteUrl + "/geo/engineer.webp",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: company.londonOfficePhoneHref.replace("tel:", ""),
      areaServed: "London",
      contactType: "customer service",
    },
    {
      "@type": "ContactPoint",
      telephone: company.sussexOfficePhoneHref.replace("tel:", ""),
      areaServed: "Sussex",
      contactType: "customer service",
    },
    {
      "@type": "ContactPoint",
      telephone: company.emergencyPhoneHref.replace("tel:", ""),
      contactType: "emergency repairs",
    },
  ],
});

const buildPageSchema = (page: SeoPage, company: SeoCompanyInfo) => {
  const common = {
    "@context": "https://schema.org",
    name: page.h1,
    description: page.metaDescription,
    url: company.siteUrl + "/" + page.slug,
  };
  const business = { "@id": company.siteUrl + "/#business" };
  if (
    page.type === "problem" ||
    page.type === "part_guide" ||
    page.type === "guide"
  ) {
    return {
      ...common,
      "@type": "Article",
      headline: page.h1,
      publisher: business,
      author: business,
      inLanguage: "en-GB",
    };
  }
  return {
    ...common,
    "@type": "Service",
    provider: business,
    serviceType:
      page.type === "location_service"
        ? page.serviceKey.replaceAll("-", " ")
        : page.linkTitle,
    areaServed:
      page.type === "location_service"
        ? page.location
        : Array.from(
            new Set([
              ...page.areasCovered,
              ...page.primaryLocation.split(" and "),
            ]),
          ),
  };
};

export const buildSeoSchemas = (page: SeoPage, company: SeoCompanyInfo) => {
  return [
    buildBusinessSchema(company),
    buildPageSchema(page, company),
    buildBreadcrumbSchema(page, company),
    buildFaqSchema(page.faq),
  ];
};

export const buildGuidesHubSchemas = (company: SeoCompanyInfo) => {
  return [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Geo Gas Guides",
      description:
        "Guides, problem pages and parts pages for boiler repair, gas safety and local call-outs across London and Sussex.",
      url: absoluteUrl("/guides", company),
    },
    buildBreadcrumbs(company, [{ name: "Guides", path: "/guides" }]),
  ];
};
