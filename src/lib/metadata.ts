import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nishthafarm.com";

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${SITE_CONFIG.name} | Premium Organic Farm`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Nishtha Farm",
    "organic farm",
    "dragon fruit",
    "red dragon fruit",
    "Kesar mango",
    "organic farming Gujarat",
    "dragon fruit plants",
    "organic produce India",
  ],
  authors: [{ name: "Hitesh K. Patel" }, { name: "Janak K. Patel" }],
  creator: SITE_CONFIG.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Premium Organic Farm`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/logo.png",
        width: 800,
        height: 800,
        alt: `${SITE_CONFIG.name} Logo`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Premium Organic Farm`,
    description: SITE_CONFIG.description,
    images: ["/images/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export function createPageMetadata(
  title: string,
  description: string,
  path: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: `${BASE_URL}${path}`,
    },
    alternates: {
      canonical: `${BASE_URL}${path}`,
    },
  };
}
