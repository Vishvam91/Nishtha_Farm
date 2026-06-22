export interface Farmer {
  id: string;
  name: string;
  role: string;
  bio: string;
  /** PLACEHOLDER: Replace with actual farmer photo path */
  image: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  benefits: string[];
  /** PLACEHOLDER: Replace with actual product image path */
  image: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  /** PLACEHOLDER: Replace with actual gallery asset path */
  src: string;
  alt: string;
  /** PLACEHOLDER: Video poster/thumbnail (images only optional) */
  poster?: string;
  span?: "tall" | "wide" | "normal";
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface NavLink {
  href: string;
  label: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: "whatsapp" | "instagram" | "facebook" | "youtube";
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  /** PLACEHOLDER: Replace with actual contact details */
  phone: string;
  email: string;
  address: string;
  /** PLACEHOLDER: Replace with actual Google Maps embed URL */
  mapEmbedUrl: string;
  mapPlaceUrl?: string;
  social: SocialLink[];
}
