import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import AboutContent from "@/components/about/AboutContent";
import Timeline from "@/components/about/Timeline";
import { createPageMetadata } from "@/lib/metadata";
import { getFarmers } from "@/lib/media.server";

export const metadata: Metadata = createPageMetadata(
  "About Us",
  "Discover the story of Nishtha Farm — a premium organic farm in Surat, Gujarat founded by Hitesh and Janak Patel, devoted to dragon fruit, Kesar mango, and sustainable agriculture.",
  "/about"
);

export default function AboutPage() {
  const farmers = getFarmers();

  return (
    <>
      <PageHero
        eyebrow="Our Heritage"
        title="About Nishtha Farm"
        subtitle="A family legacy of organic devotion, premium quality, and sustainable farming in the heart of Surat, Gujarat."
      />
      <AboutContent farmers={farmers} />
      <Timeline />
    </>
  );
}
