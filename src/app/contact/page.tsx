import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactInfo from "@/components/contact/ContactInfo";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Contact",
  "Get in touch with Nishtha Farm. WhatsApp, phone, email, and social media — connect directly with Hitesh and Janak Patel for organic product inquiries.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact Us"
        subtitle="We respond personally to every inquiry. Reach out for product availability, nursery orders, or farm visit arrangements."
      />
      <ContactInfo />
    </>
  );
}
