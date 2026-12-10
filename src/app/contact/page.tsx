// src/app/contact/page.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ContactForm } from "@/components/contact/ContactForm";
import { WhatsAppButton } from "@/components/contact/WhatsAppButton";
import { UI_COPY, COMMON_COPY, type Locale } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const meta = UI_COPY[locale].meta;

  return {
    title: meta.contactTitle,
    description: meta.contactDescription,
  };
}

async function ContactContent() {
  const locale = await getLocaleFromCookies();
  const copy = UI_COPY[locale];
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "22898479397";

  return (
    <main className="mx-auto max-w-4xl px-6 py-20 text-[#181512]">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs uppercase tracking-[0.25em] text-[#B8621B]">
          {copy.contactEyebrow}
        </p>
      </div>

      <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-5xl">
        {copy.contactTitle}
      </h1>
      <p className="mt-4 max-w-xl text-base text-[#5c534a]">{copy.contactIntro}</p>

      <div className="mt-10 grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <WhatsAppButton phoneNumber={whatsappNumber} locale={locale} />
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-6 py-20">{COMMON_COPY.en.loadingMessage}</div>}>
      <ContactContent />
    </Suspense>
  );
}