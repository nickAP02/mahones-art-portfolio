import type { Metadata } from "next";
import { ExhibitionWall } from "@/components/gallery/ExhibitionWall";
import { getAllProjects } from "@/lib/projects";
import { UI_COPY } from "@/lib/i18n";
import { getLocaleFromCookies } from "@/lib/i18n-server";
import { Suspense } from "react";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const meta = UI_COPY[locale].meta;

  return {
    title: meta.defaultTitle,
    description: meta.defaultDescription,
  };
}

async function HomeContent() {
  const locale = await getLocaleFromCookies();
  const copy = UI_COPY[locale];
  const projects = await getAllProjects(locale);

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-20">
        <p className="text-xs uppercase tracking-[0.25em] text-[#B8621B]">
          {copy.homeEyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-[1.08] md:text-6xl">
          {copy.homeTitle}
        </h1>
        <p className="mt-6 max-w-xl text-base text-[#5c534a]">
          {copy.homeIntro}
        </p>
      </section>

      <ExhibitionWall projects={projects} />
    </div>
  );
}

export default async function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="h-10 w-72 animate-pulse rounded bg-[#2c241d]/10" />
        </div>
      }
    >
      <HomeContent />
    </Suspense>
  );
}