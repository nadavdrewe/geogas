import type { Metadata } from "next";
import { SEO_COMPANY } from "@/lib/seo/company";

type BuildPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  keywords?: string[];
  noindex?: boolean;
  siteUrl?: string;
  siteName?: string;
};

export const legacyPageMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export const buildPageMetadata = ({
  title,
  description,
  path,
  keywords,
  image = {
    url: "/geo/diagnostics.webp",
    width: 1280,
    height: 720,
    alt: "Gas boiler diagnostics",
  },
  noindex = false,
  siteUrl = SEO_COMPANY.siteUrl,
  siteName = SEO_COMPANY.name,
}: BuildPageMetadataInput): Metadata => {
  const canonical = new URL(path, siteUrl).href;
  const preview = { ...image, url: new URL(image.url, siteUrl).href };

  return {
    title,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: {
      canonical,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      siteName,
      locale: "en_GB",
      images: [preview],
    },
    twitter: {
      card: "summary_large_image",
      images: [preview.url],
      title,
      description,
    },
  };
};
