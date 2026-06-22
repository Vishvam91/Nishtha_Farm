import { SITE_CONFIG } from "@/lib/constants";
import { getProducts } from "@/lib/media.server";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nishthafarm.com";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: BASE_URL,
    logo: `${BASE_URL}/images/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phone,
      contactType: "customer service",
      email: SITE_CONFIG.email,
      availableLanguage: ["English", "Hindi", "Gujarati"],
    },
    sameAs: SITE_CONFIG.social.map((s) => s.href),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address,
      addressCountry: "IN",
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.name,
    image: `${BASE_URL}/images/logo.png`,
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address,
      addressCountry: "IN",
    },
    priceRange: "$$",
    servesCuisine: undefined,
  };
}

export function getProductsSchema() {
  const products = getProducts();

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: `${BASE_URL}${product.image}`,
        brand: {
          "@type": "Brand",
          name: SITE_CONFIG.name,
        },
      },
    })),
  };
}
