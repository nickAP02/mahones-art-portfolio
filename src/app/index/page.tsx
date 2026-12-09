import Link from "next/link";
import { PROJECTS } from "@/data/projects";

export default function IndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-serif text-4xl font-semibold">Plan de l&apos;exposition</h1>
      <p className="mt-2 text-sm text-[#5c534a]">
        Index complet des planches, études de personnages et illustrations.
      </p>

      <div className="mt-10 divide-y divide-[#2c241d]/15 border-y border-[#2c241d]/15">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/projets/${project.slug}`}
            className="flex flex-wrap items-center justify-between gap-4 py-5 transition-colors hover:bg-[#f3e7c9]/50 hover:px-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
              <span className="font-serif text-xl font-medium">{project.title}</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-[#5c534a]">
              <span className="uppercase">{project.category}</span>
              <span>{project.medium}</span>
              <span>{project.year}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}