import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { ZoomLightbox } from "@/components/book/ZoomLightbox";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mahones-art-portfolio.vercel.app";

export async function generateStaticParams() {
  const projects = await getAllProjects();
  if (!Array.isArray(projects) || projects.length === 0) {
    return [{ slug: "apercu" }];
  }
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Œuvre introuvable" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `${SITE_URL}/projets/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Mahones Art`,
      description: project.summary,
      type: "article",
      url: `${SITE_URL}/projets/${project.slug}`,
      images: [
        {
          url: project.coverImage,
          alt: project.title,
        },
      ],
    },
  };
}

export default async function ProjectBookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) notFound();

  const artworkJsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: project.title,
    description: project.summary,
    artMedium: project.medium,
    dateCreated: project.year,
    image: `${SITE_URL}${project.coverImage}`,
    url: `${SITE_URL}/projets/${project.slug}`,
    creator: {
      "@type": "Person",
      name: "Mahones Art",
    },
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-[#181512]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artworkJsonLd) }}
      />

      <div className="mx-auto max-w-6xl px-6 py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#5c534a] hover:text-[#181512]"
        >
          ← Retour à la salle d&apos;exposition
        </Link>

        <header className="mt-8 grid gap-8 border-b border-[#2c241d]/15 pb-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <span
              style={{ backgroundColor: project.accentColor }}
              className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white"
            >
              {project.category} • {project.year}
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 text-sm text-[#5c534a]">{project.medium}</p>
          </div>

          <aside className="rounded bg-[#f3e7c9] p-6 md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B8621B]">
              Note de l&apos;artiste
            </h2>
            <p className="mt-3 text-sm leading-relaxed">{project.artistNotes}</p>
          </aside>
        </header>

        <section className="mt-12 space-y-10">
          {project.showcaseImages.map((img, i) => (
            <ZoomLightbox
              key={img}
              src={img}
              alt={`${project.title} (${project.medium}) — planche ${i + 1}`}
            />
          ))}
        </section>

        {project.processStages && project.processStages.length > 0 && (
          <section className="mt-16 border-t border-[#2c241d]/15 pt-12">
            <h2 className="font-serif text-2xl font-semibold">
              Coulisses du book &amp; étapes graphiques
            </h2>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              {project.processStages.map((stage) => (
                <div key={stage.id} className="space-y-3">
                  <ZoomLightbox
                    src={stage.image}
                    alt={`${project.title} — ${stage.label}`}
                  />
                  <p className="font-medium">{stage.label}</p>
                  {stage.caption && (
                    <p className="text-sm text-[#5c534a]">{stage.caption}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}