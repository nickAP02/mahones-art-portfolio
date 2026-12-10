export type Locale = "fr" | "en";

export const DEFAULT_WHATSAPP_MESSAGE: Record<Locale, string> = {
  fr: "J'ai aimé votre œuvre et je serai intéressé de travailler avec vous.",
  en: "I loved your work and would be interested in working with you.",
};

export const UI_COPY = {
  fr: {
    navGallery: "Galerie",
    navIndex: "Plan de l'exposition",
    navAbout: "À propos",
    navContact: "Contact",
    homeEyebrow: "Exposition & Book Numérique",
    homeTitle: "Mahones Art — Dessin, narration visuelle & mouvement.",
    homeIntro:
      "Parcourez la galerie des planches originales, études de personnages et scènes d'action, puis ouvrez chaque projet pour explorer ses coulisses.",
    aboutEyebrow: "Démarche & Parcours",
    aboutTitle: "À propos de Mahones Art",
    contactEyebrow: "Échanges & Commandes",
    contactTitle: "Contact",
    contactIntro:
      "Arrivé ici c'est que vous avez vu une œuvre qui vous a plu ou vous voulez échanger avec l'artiste. Vous pouvez lui laisser un message par WhatsApp ou lui envoyer un email avec votre demande en remplissant le formulaire.",
    whatsappCta: "Écrire sur WhatsApp",
    whatsappHint:
      "Le message d'accueil est prérempli et modifiable avant l'envoi dans WhatsApp.",
    galleryCta: "Explorer la galerie",
    contactCta: "Contacter l'artiste",
    meta: {
      defaultTitle: "Mahones Art — Portfolio & Galerie",
      defaultDescription:
        "Découvrez les œuvres, planches originales et étapes de création de Mahones Art.",
      aboutTitle: "À propos de l'artiste",
      aboutDescription:
        "Découvrez la démarche artistique, l'univers visuel et le processus de création de Mahones Art.",
      contactTitle: "Contact",
      contactDescription:
        "Contactez Mahones Art par WhatsApp ou via le formulaire pour une commande, une exposition ou une collaboration.",
    }
  },
  en: {
    navGallery: "Gallery",
    navIndex: "Exhibition Plan",
    navAbout: "About",
    navContact: "Contact",
    homeEyebrow: "Exhibition & Digital Book",
    homeTitle: "Mahones Art — Drawing, visual storytelling & movement.",
    homeIntro:
      "Explore the gallery of original illustrations, character studies and action scenes, then open each project to discover its behind-the-scenes process.",
    aboutEyebrow: "Practice & Journey",
    aboutTitle: "About Mahones Art",
    contactEyebrow: "Inquiries & Commissions",
    contactTitle: "Contact",
    contactIntro:
      "You've arrived here because you liked an artwork or want to exchange with the artist. You can leave him a message on WhatsApp or send him an email with your request by filling out the form.",
    whatsappCta: "Chat on WhatsApp",
    whatsappHint:
      "A default message is prefilled and can be edited before sending in WhatsApp.",
    galleryCta: "Explore gallery",
    contactCta: "Contact the artist",
    meta: {
      defaultTitle: "Mahones Art — Portfolio & Gallery",
      defaultDescription:
        "Explore the artworks, original plates, and creative process of Mahones Art.",
      aboutTitle: "About the Artist",
      aboutDescription:
        "Discover the artistic practice, visual universe, and creative process of Mahones Art.",
      contactTitle: "Contact",
      contactDescription:
        "Contact Mahones Art on WhatsApp or via the form for commissions, exhibitions, or collaborations.",
    }
  },
} as const;

export const BOOK_COPY: Record<
  Locale,
  {
    notFoundTitle: string;
    backToGallery: string;
    artistNotesTitle: string;
    processTitle: string;
    plateLabel: (index: number) => string;
  }
> = {
  fr: {
    notFoundTitle: "Œuvre introuvable",
    backToGallery: "← Retour à la salle d'exposition",
    artistNotesTitle: "Note de l'artiste",
    processTitle: "Coulisses du book & étapes graphiques",
    plateLabel: (index) => `planche ${index + 1}`,
  },
  en: {
    notFoundTitle: "Artwork not found",
    backToGallery: "← Back to the exhibition room",
    artistNotesTitle: "Artist's note",
    processTitle: "Behind the book & process stages",
    plateLabel: (index) => `plate ${index + 1}`,
  },
};

export const COMMON_COPY :Record<
  Locale,
  {
    loadingMessage : string;
    errorMessage : string;
  }
>  = {
  fr: {
    loadingMessage: "Chargement...",
    errorMessage: "Erreur de chargement",
  },
  en: {
    loadingMessage: "Loading...",
    errorMessage: "Loading error",
  },
};