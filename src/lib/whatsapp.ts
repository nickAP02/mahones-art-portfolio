import { DEFAULT_WHATSAPP_MESSAGE, type Locale } from "@/lib/i18n";

export function buildWhatsAppUrl(
  phoneNumber: string,
  locale: Locale = "fr",
  customMessage?: string
): string {
  const digitsOnly = phoneNumber.replace(/\D/g, "");
  const text = (customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE[locale]).trim();
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(text)}`;
}
