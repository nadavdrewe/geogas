import type { Metadata } from "next";
import { SiteContentProvider } from "@/components/providers/SiteContentProvider";
import Signals from "@/components/site/Signals";
import GeoChatbotSection from "@/components/chatbot/GeoChatbotSection";
import { getSiteContent } from "@/lib/siteContent";

// Only the reset and grid are shared by the current templates.
import "bootstrap/dist/css/bootstrap-reboot.min.css";
import "bootstrap/dist/css/bootstrap-grid.min.css";
import "./layout-helpers.scss";
// main styles
import "@/public/scss/main.scss";
import "./geogas.css";
import "./everyday-heroes.css";
import "./site-detail.css";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteContent();
  const siteUrl = content.global.siteUrl;
  const companyName = content.global.companyName;
  const title = `${companyName} | Gas, Boiler & Plumbing Experts`;
  const description = `${companyName} provides gas, boiler, plumbing, drainage, building works and carpentry support, landlord gas safety checks, and emergency response.`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
      "Geo Gas Services",
      "Gas engineer London and Sussex",
      "Boiler repair",
      "Landlord gas safety certificate",
      "Emergency plumbing",
      "Drain services",
      "Building works",
      "Carpentry services",
    ],
    authors: [
      {
        name: companyName,
        url: siteUrl,
      },
    ],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      type: "website",
      siteName: companyName,
    },
    twitter: {
      card: "summary",
      title,
      description:
        "Gas, boiler, plumbing, drainage, building works and carpentry support across London and Sussex.",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getSiteContent();

  return (
    <html lang="en-GB">
      <body>
        <SiteContentProvider initialContent={content}>
          <Signals />
          {children}
          <GeoChatbotSection />
        </SiteContentProvider>
      </body>
    </html>
  );
}
