"use client";

import { FaLeaf, FaHeart, FaStar, FaGlobeAmericas } from "react-icons/fa";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { WHY_CHOOSE_US } from "@/lib/constants";

const iconMap = {
  leaf: FaLeaf,
  heart: FaHeart,
  star: FaStar,
  earth: FaGlobeAmericas,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-orange/[0.03] to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Nishtha Farm"
          title="The Art of Organic Excellence"
          subtitle="Every decision we make honors the land, our family heritage, and the trust you place in us."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? FaLeaf;
            return (
              <ScrollReveal key={item.id} delay={index * 0.1}>
                <GlassCard className="h-full text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-orange/20 to-accent-magenta/20">
                    <Icon className="text-accent-orange" size={22} />
                  </div>
                  <h3 className="mb-3 font-[family-name:var(--font-cormorant)] text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </GlassCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
