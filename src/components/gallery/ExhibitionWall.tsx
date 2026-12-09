"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/animations/gsapConfig";
import { ProjectItem } from "@/types/project";

const TONE_COLORS = {
  light: { bg: "#faf8f5", text: "#181512" },
  warm: { bg: "#f3e7c9", text: "#181512" },
  dark: { bg: "#231a14", text: "#faf8f5" },
};

export function ExhibitionWall({ projects }: { projects: ProjectItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>(".artwork-card");

        cards.forEach((card) => {
          const tone = (card.dataset.tone as keyof typeof TONE_COLORS) || "light";
          const img = card.querySelector(".artwork-image");

          // Entrée douce du cadre
          gsap.fromTo(
            card,
            { y: 50, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );

          // Légère parallaxe sur l'illustration
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.07, yPercent: -3 },
              {
                scale: 1,
                yPercent: 3,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }

          // Changement d'ambiance de la salle selon l'œuvre visible
          ScrollTrigger.create({
            trigger: card,
            start: "top 55%",
            end: "bottom 45%",
            onEnter: () =>
              gsap.to(document.body, {
                backgroundColor: TONE_COLORS[tone].bg,
                color: TONE_COLORS[tone].text,
                duration: 0.5,
              }),
            onEnterBack: () =>
              gsap.to(document.body, {
                backgroundColor: TONE_COLORS[tone].bg,
                color: TONE_COLORS[tone].text,
                duration: 0.5,
              }),
          });
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="space-y-32 py-16">
      {projects.map((project, idx) => (
        <article
          key={project.slug}
          data-tone={project.tone}
          className={`artwork-card mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-12 ${
            idx % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
          }`}
        >
          {/* Cadre de l'œuvre */}
          <Link
            href={`/projets/${project.slug}`}
            className="group relative block overflow-hidden border border-current/20 bg-white shadow-xl md:col-span-8"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="artwork-image object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <span
              style={{ backgroundColor: project.accentColor }}
              className="absolute bottom-4 right-4 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow"
            >
              Ouvrir le book →
            </span>
          </Link>

          {/* Cartel d'exposition */}
          <div className="space-y-4 md:col-span-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest opacity-70">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: project.accentColor }}
              />
              <span>{project.category}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>

            <h2 className="font-serif text-3xl font-semibold leading-tight">
              {project.title}
            </h2>

            <p className="text-sm opacity-80">{project.medium}</p>
            <p className="leading-relaxed opacity-90">{project.summary}</p>

            <Link
              href={`/projets/${project.slug}`}
              className="inline-block border-b border-current pb-1 text-sm font-medium transition-opacity hover:opacity-70"
            >
              Explorer les planches et notes
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}