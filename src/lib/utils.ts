import { SITE_CONFIG, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/constants";

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function getWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  const whatsapp = SITE_CONFIG.social.find((s) => s.icon === "whatsapp");
  const baseUrl = whatsapp?.href ?? "https://wa.me/91XXXXXXXXXX";
  const encoded = encodeURIComponent(message);
  return `${baseUrl}?text=${encoded}`;
}

export function formatPhoneForTel(phone: string): string {
  return phone.replace(/\s/g, "");
}
