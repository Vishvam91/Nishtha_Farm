"use client";

import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MeetTheFarmers from "@/components/home/MeetTheFarmers";
import type { Farmer } from "@/types";

interface AboutContentProps {
  farmers: Farmer[];
}

export default function AboutContent({ farmers }: AboutContentProps) {
  return (
    <>
      <section className="section-padding">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <ScrollReveal>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="Rooted in Devotion, Nishtha"
                subtitle="Nishtha means devotion — and that is the foundation of everything we grow at our farm in Surat, Gujarat."
                className="mb-0"
              />
              <p className="mt-6 text-sm leading-relaxed text-muted md:text-base">
                What began as a family dream has blossomed into a premium organic farm
                recognized for exceptional red dragon fruit, legendary Kesar mangoes, and
                healthy nursery saplings. Hitesh and Janak Patel transformed their ancestral
                land through patience, organic wisdom, and an unwavering commitment to quality
                over quantity.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                Today, Nishtha Farm stands as a testament to what happens when traditional
                Gujarati farming heritage meets modern organic excellence — producing fruits
                and plants that nourish both body and soul.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <GlassCard className="h-full">
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl text-white">
                  Organic Farming Philosophy
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  We believe the best produce comes from living soil — rich, balanced, and
                  teeming with natural life. Our philosophy rejects shortcuts: no synthetic
                  pesticides, no chemical fertilizers, no compromises. Every vine, tree, and
                  sapling receives individual attention, guided by the rhythms of nature
                  rather than industrial schedules.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/80">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                    Soil-first organic enrichment
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                    Integrated pest management naturally
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                    Seasonal harvesting at peak ripeness
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                    Transparent farm-to-customer relationships
                  </li>
                </ul>
              </GlassCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-nature-gradient">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Sustainability"
            title="Stewards of the Land"
            subtitle="Our practices protect the environment while ensuring exceptional harvests for generations."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Water Conservation",
                desc: "Drip irrigation and rainwater harvesting minimize waste while nourishing every plant precisely.",
              },
              {
                title: "Composting Cycle",
                desc: "Farm waste becomes rich organic compost, closing the loop and enriching our living soil.",
              },
              {
                title: "Biodiversity",
                desc: "Companion planting and natural habitats support pollinators and maintain ecological balance.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <GlassCard className="h-full">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.desc}</p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <MeetTheFarmers farmers={farmers} />
    </>
  );
}
