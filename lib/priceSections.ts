import type { SiteContent } from "@/data/siteContent";

// The directory, jump links and search use the same anchors and published prices.
export function priceSections(prices: SiteContent["pricingPage"]) {
  return [
    {
      id: "servicing-prices",
      title: "Boiler servicing & landlord checks",
      items: prices.serviceItems,
    },
    {
      id: "installation-prices",
      title: "Installation & replacement",
      items: prices.installationItems,
    },
    {
      id: "upgrade-prices",
      title: "System upgrades",
      items: prices.salesItems,
    },
    {
      id: "electrical-prices",
      title: "Electrical work",
      items: prices.electricalItems,
    },
  ];
}
