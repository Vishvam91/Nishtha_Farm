"use client";

import { motion } from "framer-motion";
import { WhatsAppButton } from "@/components/ui/Button";
import GlassCard, { OptimizedImage } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/ui/SectionHeading";
import type { Product } from "@/types";
import { FaCheck } from "react-icons/fa";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const reversed = index % 2 === 1;

  return (
    <ScrollReveal delay={0.1}>
      <GlassCard className="overflow-hidden p-0" hover={false}>
        <div
          className={`grid lg:grid-cols-2 ${reversed ? "lg:[direction:rtl]" : ""}`}
        >
          <div className={`relative min-h-[320px] lg:min-h-[480px] ${reversed ? "lg:[direction:ltr]" : ""}`}>
            {/* PLACEHOLDER: Replace product SVG with actual product photo */}
            <OptimizedImage
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/40" />
          </div>

          <div className={`flex flex-col justify-center p-8 md:p-12 lg:p-16 ${reversed ? "lg:[direction:ltr]" : ""}`}>
            <span className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-orange">
              Premium Organic
            </span>
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl font-light text-white md:text-4xl lg:text-5xl">
              {product.name}
            </h2>
            <p className="mt-2 text-accent-green">{product.tagline}</p>
            <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
              {product.description}
            </p>

            <ul className="mt-8 space-y-3">
              {product.benefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <FaCheck className="mt-0.5 shrink-0 text-accent-green" size={14} />
                  {benefit}
                </motion.li>
              ))}
            </ul>

            <div className="mt-10">
              <WhatsAppButton label="Inquire on WhatsApp" />
            </div>
          </div>
        </div>
      </GlassCard>
    </ScrollReveal>
  );
}
