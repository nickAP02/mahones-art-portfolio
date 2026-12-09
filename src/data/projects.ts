import { ProjectItem } from "@/types/project";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "impact-et-lance",
    title: "L'Impact — Scène de bataille",
    year: "2026",
    category: "bd",
    medium: "Encre numérique au trait",
    tone: "light",
    accentColor: "#B8621B",
    frameRatio: "landscape",
    coverImage: "/images/projects/combat-lance.jpg",
    summary: "Planche d'action axée sur la plongée dramatique et la tension du trait.",
    artistNotes:
      "Travail sur les raccourcis anatomiques et l'énergie brute de l'encrage noir sans artifices de couleur.",
    showcaseImages: ["/images/projects/combat-lance.jpg"],
    processStages: [
      {
        id: "encrage",
        label: "Encrage final",
        image: "/images/projects/combat-lance.jpg",
        caption: "Netteté des contours et gestion des éclats de mouvement.",
      },
    ],
  },
  {
    slug: "triptyque-personnages",
    title: "Étude de personnages — Trio",
    year: "2026",
    category: "personnages",
    medium: "Illustration numérique & aplats couleurs",
    tone: "warm",
    accentColor: "#EE6C8A",
    frameRatio: "wide",
    coverImage: "/images/projects/character-sheet.jpg",
    summary: "Fiches de character design explorant attitudes, silhouettes et palettes.",
    artistNotes:
      "Chaque personnage possède sa propre dominante chromatique (rose corail, jaune ambré, gris ardoise) et un cadrage double plan.",
    showcaseImages: ["/images/projects/character-sheet.jpg"],
  },
  {
    slug: "charge-guerriere",
    title: "La Charge — Illustration couleur",
    year: "2026",
    category: "illustration",
    medium: "Encrage, trames de vitesse & mise en couleur",
    tone: "dark",
    accentColor: "#F5BE49",
    frameRatio: "landscape",
    coverImage: "/images/projects/charge-action.jpg",
    summary: "Illustration dynamique mêlant flou cinétique, ciel texturé et mise en couleur contrastée.",
    artistNotes:
      "Le contraste entre l'arrière-plan monochrome en mouvement et le personnage principal colorisé dirige immédiatement le regard.",
    showcaseImages: ["/images/projects/charge-action.jpg"],
  },
  {
    slug: "duel-trame-manga",
    title: "Face-à-face — Planche tramée",
    year: "2026",
    category: "bd",
    medium: "Encre noire & trames",
    tone: "light",
    accentColor: "#B8621B",
    frameRatio: "landscape",
    coverImage: "/images/projects/duel-trame.jpg",
    summary: "Séquence d'affrontement avec lignes de vitesse et contrastes de trames.",
    artistNotes:
      "Recherche de rythme visuel inspirée des codes du manga d'action et de la bande dessinée.",
    showcaseImages: ["/images/projects/duel-trame.jpg"],
  },
];