"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { HiPlay } from "react-icons/hi";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import { OptimizedImage } from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import type { GalleryItem } from "@/types";
import { cn } from "@/lib/utils";

interface GalleryPreviewProps {
  items: GalleryItem[];
}

function getPreviewSrc(item: GalleryItem) {
  return item.type === "video" ? item.poster ?? "/images/logo.png" : item.src;
}

export default function GalleryPreview({ items }: GalleryPreviewProps) {
  const previewItems = items.slice(0, 4);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Visual Journey"
          title="Life at Nishtha Farm"
          subtitle="Glimpse the orchards, harvests, and moments that define our organic way of life."
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {previewItems.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.08}>
              <Link
                href="/gallery"
                className={cn(
                  "group relative block overflow-hidden rounded-2xl",
                  index === 0 && "col-span-2 row-span-2 aspect-square md:aspect-auto md:min-h-[400px]",
                  index !== 0 && "aspect-square"
                )}
              >
                <OptimizedImage
                  src={getPreviewSrc(item)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                      <HiPlay className="text-white" size={20} />
                    </div>
                  </div>
                )}
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Button href="/gallery" variant="secondary">
            View Full Gallery
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
