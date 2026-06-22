"use client";

import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import SectionHeading, { ScrollReveal } from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { WhatsAppButton } from "@/components/ui/Button";
import FreeLocationMap from "@/components/contact/FreeLocationMap";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl, formatPhoneForTel } from "@/lib/utils";

const socialIcons = {
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  facebook: FaFacebook,
  youtube: FaYoutube,
};

export default function ContactInfo() {
  const mapLatitude = 21.2774515;
  const mapLongitude = 72.8006718;
  const mapPlaceUrl = SITE_CONFIG.mapPlaceUrl?.trim() || "";
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapLatitude},${mapLongitude}`;
  const openInMapsUrl = mapPlaceUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SITE_CONFIG.name}, ${SITE_CONFIG.address}`
  )}`;

  return (
    <section className="section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <GlassCard>
              <SectionHeading
                align="left"
                eyebrow="Reach Out"
                title="We'd Love to Hear From You"
                subtitle="Whether you're inquiring about our dragon fruit, Kesar mangoes, or nursery plants — we're here to help personally."
                className="mb-8"
              />

              <div className="space-y-6">
                <a
                  href={`tel:${formatPhoneForTel(SITE_CONFIG.phone)}`}
                  className="flex items-start gap-4 text-muted transition-colors hover:text-white"
                >
                  <HiPhone className="mt-0.5 shrink-0 text-accent-orange" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">Phone</p>
                    <p className="mt-1">{SITE_CONFIG.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-4 text-muted transition-colors hover:text-white"
                >
                  <HiMail className="mt-0.5 shrink-0 text-accent-orange" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">Email</p>
                    <p className="mt-1">{SITE_CONFIG.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 text-muted">
                  <HiLocationMarker className="mt-0.5 shrink-0 text-accent-orange" size={20} />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50">Address</p>
                    <p className="mt-1 leading-relaxed">{SITE_CONFIG.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <WhatsAppButton />
              </div>
            </GlassCard>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <GlassCard className="h-full">
              <h3 className="mb-6 font-[family-name:var(--font-cormorant)] text-2xl text-white">
                Follow Our Journey
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {SITE_CONFIG.social.map((social) => {
                  const Icon = socialIcons[social.icon];
                  const href = social.icon === "whatsapp" ? getWhatsAppUrl() : social.href;
                  return (
                    <a
                      key={social.name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-white/10 p-4 transition-all hover:border-accent-orange/40 hover:bg-white/5"
                    >
                      <Icon className="text-accent-orange" size={22} />
                      <span className="text-sm font-medium text-white">{social.name}</span>
                    </a>
                  );
                })}
              </div>
            </GlassCard>
          </ScrollReveal>
        </div>

        {/* Free OpenStreetMap map for the contact location */}
        <ScrollReveal delay={0.2} className="mt-8">
          <GlassCard className="overflow-hidden p-0">
            <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
              <FreeLocationMap
                latitude={mapLatitude}
                longitude={mapLongitude}
              />
            </div>
            <div className="mt-4 flex justify-end">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-accent-orange px-4 py-2 text-sm font-medium text-black shadow-sm hover:opacity-90"
              >
                Open Directions
              </a>
              <a
                href={openInMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-3 inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-90"
              >
                Open in Maps
              </a>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
