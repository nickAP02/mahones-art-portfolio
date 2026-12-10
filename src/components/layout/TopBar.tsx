import { Suspense } from "react";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/i18n/LocaleSwitcher";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { UI_COPY } from "@/lib/i18n";

async function TopBarContent() {
  const locale = await getLocaleFromCookies();
  const copy = UI_COPY[locale];

  return (
    <header className="sticky top-0 z-40 border-b border-[#2c241d]/15 bg-[#faf8f5]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <span className="inline-block h-3 w-3 rounded-full bg-[#B8621B] transition-transform group-hover:scale-125" />
          <span className="font-serif text-xl font-semibold tracking-tight">
            Mahones Art
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-[#B8621B]">
            {copy.navGallery}
          </Link>
          <Link href="/index" className="transition-colors hover:text-[#EE6C8A]">
            {copy.navIndex}
          </Link>
          <Link href="/a-propos" className="transition-colors hover:text-[#B8621B]">
            {copy.navAbout}
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[#B8621B]">
            {copy.navContact}
          </Link>
          <LocaleSwitcher currentLocale={locale} />
        </nav>
      </div>
    </header>
  );
}

export function TopBar() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-40 border-b border-[#2c241d]/15 bg-[#faf8f5]/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <span className="font-serif text-xl font-semibold tracking-tight">
              Mahones Art
            </span>
            <span className="text-xs font-medium text-[#2c241d]/60">FR | EN</span>
          </div>
        </header>
      }
    >
      <TopBarContent />
    </Suspense>
  );
}