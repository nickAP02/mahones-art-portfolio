"use client";

import { useState } from "react";
import { UI_COPY, type Locale } from "@/lib/i18n";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  phoneNumber: string;
  locale: Locale;
}

export function WhatsAppButton({ phoneNumber, locale }: WhatsAppButtonProps) {
  const copy = UI_COPY[locale];
  const [customText, setCustomText] = useState("");
  const href = buildWhatsAppUrl(phoneNumber, locale, customText);

  return (
    <div className="space-y-3 rounded-2xl border border-[#181512]/15 bg-white p-6">
      <p className="text-xs uppercase tracking-[0.2em] text-[#B8621B]">
        WhatsApp Direct
      </p>
      <p className="text-xs text-[#5c534a]">{copy.whatsappHint}</p>

      <label htmlFor="wa-message" className="sr-only">
        {copy.whatsappCta}
      </label>
      <textarea
        id="wa-message"
        rows={3}
        value={customText}
        onChange={(e) => setCustomText(e.target.value)}
        placeholder={
          locale === "fr"
            ? "J'ai aimé votre œuvre et je serai intéressé de travailler avec vous."
            : "I loved your work and would be interested in working with you."
        }
        className="w-full rounded-lg border border-[#181512]/20 px-3 py-2 text-xs text-[#181512] outline-none focus:border-[#B8621B]"
      />

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center rounded-full bg-[#181512] px-5 py-3 text-sm font-medium text-[#faf8f5] transition hover:opacity-90"
      >
        {copy.whatsappCta}
      </a>
    </div>
  );
}