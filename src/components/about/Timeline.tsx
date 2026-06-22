"use client";

import { useEffect, useRef } from "react";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { TIMELINE_EVENTS } from "@/lib/constants";

export default function Timeline() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && lineRef.current) {
          lineRef.current.style.height = "100%";
        }
      },
      { threshold: 0.2 }
    );

    if (lineRef.current?.parentElement) {
      observer.observe(lineRef.current.parentElement);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Our Journey"
          title="A Timeline of Devotion"
          subtitle="From a family dream to a premium organic brand — every milestone rooted in the soil."
        />

        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-4 top-0 h-0 w-px bg-gradient-to-b from-accent-orange via-accent-magenta to-accent-green transition-all duration-[2000ms] ease-out md:left-1/2 md:-translate-x-px"
            style={{ height: "0%" }}
          />

          <div className="space-y-12">
            {TIMELINE_EVENTS.map((event, index) => {
              const isLeft = index % 2 === 0;
              return (
                <ScrollReveal key={event.year} delay={index * 0.08}>
                  <div
                    className={`relative flex items-center gap-8 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    <div className="hidden flex-1 md:block" />
                    <div className="absolute left-4 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full bg-accent-orange ring-4 ring-background md:left-1/2">
                      <div className="h-1.5 w-1.5 rounded-full bg-white" />
                    </div>
                    <div className="flex-1 pl-10 md:pl-0">
                      <GlassCard className={`${isLeft ? "md:mr-8" : "md:ml-8"}`}>
                        <span className="text-sm font-semibold text-accent-orange">
                          {event.year}
                        </span>
                        <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-xl font-medium text-white md:text-2xl">
                          {event.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {event.description}
                        </p>
                      </GlassCard>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
