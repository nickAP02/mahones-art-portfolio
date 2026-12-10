"use client";

import { useRouter } from "next/navigation";
import type { Locale } from "../../lib/i18n";

interface LocaleSwitcherProps {
  currentLocale: Locale;
}

export function LocaleSwitcher({ currentLocale }: LocaleSwitcherProps) {
  const router = useRouter();

  function selectLocale(nextLocale: Locale) {
    document.cookie = `mahones_locale=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-full border border-[#181512]/20 bg-white p-0.5 text-xs font-medium"
    >
      <button
        type="button"
        onClick={() => selectLocale("fr")}
        className={`rounded-full px-2.5 py-1 transition ${
          currentLocale === "fr"
            ? "bg-[#181512] text-[#faf8f5]"
            : "text-[#181512]/70 hover:text-[#181512]"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => selectLocale("en")}
        className={`rounded-full px-2.5 py-1 transition ${
          currentLocale === "en"
            ? "bg-[#181512] text-[#faf8f5]"
            : "text-[#181512]/70 hover:text-[#181512]"
        }`}
      >
        EN
      </button>
    </div>
  );
}