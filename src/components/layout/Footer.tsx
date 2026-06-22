import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

const socialIcons = {
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
  facebook: FaFacebook,
  youtube: FaYoutube,
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="section-padding mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt={`${SITE_CONFIG.name} Logo`}
                width={56}
                height={56}
                className="h-14 w-14 rounded-full object-contain"
              />
              <div>
                <p className="font-[family-name:var(--font-cormorant)] text-xl font-semibold text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-sm text-accent-green">Organic</p>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {SITE_CONFIG.tagline}. Cultivated with devotion in Gujarat, India.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
              Explore
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent-orange"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>{SITE_CONFIG.phone}</li>
              <li>{SITE_CONFIG.email}</li>
              <li className="max-w-xs leading-relaxed">{SITE_CONFIG.address}</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white/80">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {SITE_CONFIG.social.map((social) => {
                const Icon = socialIcons[social.icon];
                const href = social.icon === "whatsapp" ? getWhatsAppUrl() : social.href;
                return (
                  <a
                    key={social.name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-full glass transition-all hover:border-accent-orange/50 hover:text-accent-orange"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Founded by Hitesh K. Patel &amp; Janak K. Patel
          </p>
        </div>
      </div>
    </footer>
  );
}
