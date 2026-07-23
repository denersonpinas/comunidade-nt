import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface BuildMetadataParams {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Helper central para geração de metadados (SEO + Open Graph + Twitter).
 * Use em cada `page.tsx` via `generateMetadata`.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = siteConfig.defaultOgImage,
  noIndex = false,
}: BuildMetadataParams): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
