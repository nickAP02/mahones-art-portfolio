import { ExhibitionWall } from "@/components/gallery/ExhibitionWall";
import { getAllProjects } from "@/lib/projects";

export const revalidate = 60; // Rafraîchit le catalogue toutes les 60s après ajout dans Supabase

export default async function HomePage() {
  const projects = await getAllProjects();

  return (
    <div>
      <section className="mx-auto max-w-6xl px-6 pb-8 pt-20">
        <p className="text-xs uppercase tracking-[0.25em] text-[#B8621B]">
          Exposition &amp; Book Numérique
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-5xl font-semibold leading-[1.08] md:text-6xl">
          Mahones Art — Dessin, narration visuelle &amp; mouvement.
        </h1>
        <p className="mt-6 max-w-xl text-base text-[#5c534a]">
          Parcourez la galerie des planches originales, études de personnages et
          scènes d&apos;action, puis ouvrez chaque projet pour explorer ses coulisses.
        </p>
      </section>

      <ExhibitionWall projects={projects} />
    </div>
  );
}