"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard, { OptimizedImage } from "@/components/ui/GlassCard";
import type { Product } from "@/types";

interface ProductHighlightsProps {
  products: Product[];
}

export default function ProductHighlights({ products }: ProductHighlightsProps) {
  return (
    <section id="highlights" className="section-padding bg-nature-gradient">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Harvest"
          title="Nature's Finest Selections"
          subtitle="Three signature offerings, each cultivated with organic devotion and premium care."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.1}>
              <Link href="/products" className="group block h-full">
                <GlassCard className="h-full overflow-hidden p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <OptimizedImage
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-accent-green/20 px-3 py-1 text-xs font-medium text-accent-green backdrop-blur-sm">
                      Organic
                    </span>
                  </div>
                  <div className="p-6 md:p-8">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-white">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-muted line-clamp-2">
                      {product.tagline}
                    </p>
                    <motion.span
                      className="mt-4 inline-flex items-center text-sm font-medium text-accent-orange"
                      whileHover={{ x: 4 }}
                    >
                      Discover more →
                    </motion.span>
                  </div>
                </GlassCard>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
