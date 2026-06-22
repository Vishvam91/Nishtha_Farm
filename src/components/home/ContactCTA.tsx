"use client";

import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import Button, { WhatsAppButton } from "@/components/ui/Button";

export default function ContactCTA() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-orange/10 via-transparent to-accent-magenta/10" />

      <div className="relative mx-auto max-w-4xl text-center">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Connect With Us"
            title="Experience Farm-Fresh Organic"
            subtitle="Reach out directly for inquiries about our products, nursery plants, or farm visits. We respond personally — no bots, no middlemen."
          />

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton label="Chat on WhatsApp" />
            <Button href="/contact" variant="secondary">
              Contact Details
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
