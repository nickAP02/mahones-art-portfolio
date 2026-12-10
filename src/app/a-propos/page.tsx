import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "À propos de l'artiste",
  description:
    "Découvrez la démarche artistique, l'univers visuel et le processus de création de Mahones Art.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20 text-[#181512]">
      <p className="text-xs uppercase tracking-[0.25em] text-[#B8621B]">
        Démarche &amp; Parcours
      </p>

      <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight md:text-5xl">
        À propos de Mahones Art
      </h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-[#5c534a]">
        <p>
          Mahones Art est un illustrateur et auteur de bande dessinée Togolais, son objectif c'est d'amener les autres à adorer Dieu et à connaître Jésus-Christ au travers de ses œuvres. 
          Ses caractères, illustrations originales et des planches de bande dessinée sont inspirées de Dieu.
        </p>
        <p>
          Découvrez ses œuvres tout en parcourant ce site et laissez vous immerger dans son univers
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/"
          className="rounded-full bg-[#181512] px-6 py-3 text-sm font-medium text-[#faf8f5] transition hover:opacity-90"
        >
          Explorer la galerie
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-[#181512]/25 px-6 py-3 text-sm font-medium text-[#181512] transition hover:bg-[#181512]/5"
        >
          Contacter l&apos;artiste
        </Link>
      </div>
    </main>
  );
}