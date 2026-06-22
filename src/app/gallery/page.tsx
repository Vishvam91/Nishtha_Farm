import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { createPageMetadata } from "@/lib/metadata";
import { getGalleryItems } from "@/lib/media.server";

export const metadata: Metadata = createPageMetadata(
  "Gallery",
  "Explore photos and videos from Nishtha Farm — orchards, harvests, nursery, and life on our organic farm in Surat, Gujarat.",
  "/gallery"
);

export default function GalleryPage() {
  const galleryItems = getGalleryItems();

  return (
    <>
      <PageHero
        eyebrow="Visual Story"
        title="Gallery"
        subtitle="Moments captured across our orchards, nurseries, and harvest seasons. Every frame tells our organic story."
      />
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <MasonryGallery items={galleryItems} />
        </div>
      </section>
    </>
  );
}
