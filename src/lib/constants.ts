import type {
  Farmer,
  GalleryItem,
  NavLink,
  Product,
  SiteConfig,
  TimelineEvent,
  WhyChooseItem,
} from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "Nishtha Farm",
  tagline: "Organic Excellence from Soil to Soul",
  description:
    "Premium organic farm specializing in Red Dragon Fruit, Kesar Mango, and dragon fruit plants. Cultivated with devotion by the Patel family in Gujarat, India.",
  // PLACEHOLDER: Replace with actual mobile number
  phone: "+91 7755869191",
  // PLACEHOLDER: Replace with actual email
  email: "nishthafarm9191@gmail.com",
  // PLACEHOLDER: Replace with actual farm address
  address: "Nishtha Farm, Kosam, Kanad,Olpad, Surat, Gujarat — PIN 394520",
  // Google Maps embed centered on the farm coordinates
  mapEmbedUrl:
    "https://www.google.com/maps?q=21.2774515,72.8006718&z=17&output=embed",
  mapPlaceUrl:
    "https://www.google.com/maps/place/Nishtha+Farm/@21.2783075,72.7915413,14.92z/data=!4m6!3m5!1s0x3be04b878f062a0f:0xd99c7599699d7c2e!8m2!3d21.2774515!4d72.8006718!16s%2Fg%2F11q2w_cmrg?entry=ttu&g_ep=EgoyMDI2MDYxNi4wIKXMDSoASAFQAw%3D%3D",
  social: [
    {
      name: "WhatsApp",
      href: "https://wa.me/917755869191",
      icon: "whatsapp",
    },
    {
      name: "Instagram",
      href: "https://instagram.com/_nishthafarm_",
      icon: "instagram",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1EQ7Cw9T5z/",
      icon: "facebook",
    },
    
  ],
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Nishtha Farm! I would like to get in touch regarding your organic products.";

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const PRODUCTS: Product[] = [
  {
    id: "organic-red-dragon-fruit",
    name: "Organic Red Dragon Fruit",
    tagline: "Nature's jewel, hand-harvested at peak ripeness",
    description:
      "Our signature organic red dragon fruit is cultivated without synthetic pesticides or fertilizers. Each fruit is carefully selected for its vibrant magenta flesh, delicate sweetness, and exceptional nutritional profile.",
    benefits: [
      "100% certified organic cultivation",
      "Rich in antioxidants and vitamin C",
      "Hand-picked at optimal ripeness",
      "Zero artificial preservatives",
      "Farm-fresh delivery across seasons",
    ],
    // PLACEHOLDER: Replace with actual product image
    image: "/images/products/dragon-fruit.svg",
  },
  {
    id: "kesar-mango",
    name: "Kesar Mango",
    tagline: "The golden crown of Gujarat's orchards",
    description:
      "Experience the legendary Kesar mango — saffron-hued, aromatic, and irresistibly sweet. Grown in our organic orchards using traditional methods passed down through generations of the Patel family.",
    benefits: [
      "Authentic Gir-region Kesar variety",
      "Organic soil enrichment practices",
      "Intense saffron aroma and flavor",
      "Seasonal limited harvest",
      "Premium export-grade quality",
    ],
    // PLACEHOLDER: Replace with actual product image
    image: "/images/products/kesar-mango.svg",
  },
  {
    id: "red-dragon-fruit-plants",
    name: "Red Dragon Fruit Plants",
    tagline: "Start your organic journey with premium saplings",
    description:
      "Healthy, disease-resistant red dragon fruit saplings nurtured in our nursery. Perfect for home gardens, commercial farms, and sustainable agriculture projects seeking premium organic produce.",
    benefits: [
      "Grafted from our best-performing vines",
      "Organic nursery-grown saplings",
      "Complete planting guidance included",
      "High survival rate guarantee",
      "Ideal for tropical and subtropical climates",
    ],
    // PLACEHOLDER: Replace with actual product image
    image: "/images/products/dragon-fruit-plant.svg",
  },
];

export const FARMERS: Farmer[] = [
  {
    id: "hitesh-patel",
    name: "Hitesh K. Patel",
    role: "Founder & Organic Farmer",
    bio: "With over two decades of hands-on farming experience, Hitesh founded Nishtha Farm with a vision to bring world-class organic produce from Gujarat to discerning customers. His expertise in dragon fruit cultivation and sustainable orchard management has transformed the family land into a premium organic destination.",
    // PLACEHOLDER: Replace with actual farmer photo
    image: "/images/farmers/hitesh-patel.JPG",
  },
  {
    id: "janak-patel",
    name: "Janak K. Patel",
    role: "Co-Founder & Organic Farmer",
    bio: "Janak brings deep knowledge of traditional Gujarati farming wisdom combined with modern organic practices. As co-founder, he oversees quality assurance, nursery operations, and the family's commitment to chemical-free agriculture that honors both the land and future generations.",
    // PLACEHOLDER: Replace with actual farmer photo
    image: "/images/farmers/janak-patel.jpg",
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "organic",
    title: "Certified Organic",
    description:
      "Every crop is grown without synthetic chemicals, honoring the earth and delivering pure, untainted nutrition.",
    icon: "leaf",
  },
  {
    id: "family",
    title: "Family Heritage",
    description:
      "Two generations of Patel farmers pour their devotion into every harvest, ensuring personal care at every step.",
    icon: "heart",
  },
  {
    id: "premium",
    title: "Premium Quality",
    description:
      "Hand-selected fruits and expertly nurtured plants meet the highest standards of taste, appearance, and freshness.",
    icon: "star",
  },
  {
    id: "sustainable",
    title: "Sustainable Practices",
    description:
      "Water conservation, composting, and biodiversity-friendly farming protect our land for generations to come.",
    icon: "earth",
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2005",
    title: "The Beginning",
    description:
      "The Patel family acquired fertile land in Gujarat with a dream of growing premium fruits using traditional methods.",
  },
  {
    year: "2012",
    title: "Organic Transition",
    description:
      "A conscious shift to fully organic farming — eliminating chemicals and embracing natural soil enrichment.",
  },
  {
    year: "2016",
    title: "Dragon Fruit Pioneer",
    description:
      "Nishtha Farm became one of the first in the region to successfully cultivate commercial red dragon fruit.",
  },
  {
    year: "2019",
    title: "Kesar Orchard Expansion",
    description:
      "Premium Kesar mango orchards were established, combining Gir-region heritage with organic excellence.",
  },
  {
    year: "2022",
    title: "Nursery Launch",
    description:
      "Opening our organic nursery to share premium dragon fruit saplings with fellow farmers and enthusiasts.",
  },
  {
    year: "Today",
    title: "Nishtha Farm",
    description:
      "A premium organic brand serving customers across India through direct relationships built on trust and quality.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    type: "image",
    src: "/images/gallery/farm-aerial.svg",
    alt: "PLACEHOLDER: Aerial view of Nishtha Farm",
    span: "wide",
  },
  {
    id: "g2",
    type: "image",
    src: "/images/gallery/dragon-fruit-harvest.svg",
    alt: "PLACEHOLDER: Dragon fruit harvest",
    span: "tall",
  },
  {
    id: "g3",
    type: "image",
    src: "/images/gallery/kesar-mango.svg",
    alt: "PLACEHOLDER: Kesar mango orchard",
    span: "normal",
  },
  {
    id: "g4",
    type: "video",
    src: "/videos/farm-tour-placeholder.mp4",
    poster: "/images/gallery/farm-tour-poster.svg",
    alt: "PLACEHOLDER: Farm tour video",
    span: "wide",
  },
  {
    id: "g5",
    type: "image",
    src: "/images/gallery/nursery.svg",
    alt: "PLACEHOLDER: Dragon fruit nursery",
    span: "normal",
  },
  {
    id: "g6",
    type: "image",
    src: "/images/gallery/sunset-farm.svg",
    alt: "PLACEHOLDER: Sunset over the farm",
    span: "tall",
  },
  {
    id: "g7",
    type: "image",
    src: "/images/gallery/organic-farming.svg",
    alt: "PLACEHOLDER: Organic farming practices",
    span: "normal",
  },
  {
    id: "g8",
    type: "video",
    src: "/videos/harvest-placeholder.mp4",
    poster: "/images/gallery/harvest-poster.svg",
    alt: "PLACEHOLDER: Harvest season video",
    span: "wide",
  },
];

/** PLACEHOLDER: Replace with actual hero background video */
export const HERO_VIDEO_SRC = "/videos/hero-placeholder.mp4";
/** PLACEHOLDER: Replace with actual hero video poster */
export const HERO_VIDEO_POSTER = "/images/hero-poster.svg";
