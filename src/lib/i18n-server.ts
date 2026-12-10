import "server-only";
import { cookies } from "next/headers";
import type { Locale } from "@/lib/i18n";

export async function getLocaleFromCookies(): Promise<Locale> {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get("mahones_locale")?.value;
  return rawLocale === "en" ? "en" : "fr";
}