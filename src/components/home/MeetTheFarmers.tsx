"use client";

import { motion } from "framer-motion";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard, { OptimizedImage } from "@/components/ui/GlassCard";
import type { Farmer } from "@/types";

interface MeetTheFarmersProps {
  farmers: Farmer[];
}

export default function MeetTheFarmers({ farmers }: MeetTheFarmersProps) {
  return (
    <section className="section-padding bg-nature-gradient">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The People Behind the Harvest"
          title="Meet The Farmers"
          subtitle="Two generations of the Patel family, united by a shared devotion to organic farming and premium quality."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {farmers.map((farmer, index) => (
            <ScrollReveal key={farmer.id} delay={index * 0.15}>
              <GlassCard className="group overflow-hidden">
                <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left sm:gap-8">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative mb-6 h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-accent-orange/30 sm:mb-0"
                  >
                    {/* PLACEHOLDER: Replace farmer SVG with actual photo */}
                    <OptimizedImage
                      src={farmer.image}
                      alt={farmer.name}
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 rounded-full ring-4 ring-accent-orange/0 transition-all group-hover:ring-accent-orange/20" />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-medium text-white md:text-3xl">
                      {farmer.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent-green">
                      {farmer.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {farmer.bio}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
