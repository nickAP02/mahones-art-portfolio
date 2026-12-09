import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { TopBar } from "@/components/layout/TopBar";
import "./globals.css";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mahones-art-portfolio.vercel.app";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mahones Art — Galerie & Book d'Illustration et BD",
    template: "%s | Mahones Art",
  },
  description:
    "Portfolio immersif de Mahones Art : planches de bande dessinée, character design, illustrations et animation.",
  keywords: [
    "Mahones Art",
    "illustrateur",
    "bande dessinée",
    "BD",
    "character design",
    "animation",
    "portfolio illustration",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: "Mahones Art",
    title: "Mahones Art — Galerie & Book d'Illustration et BD",
    description:
      "Découvrez les planches, études de personnages et illustrations originales de Mahones Art.",
    images: [
      {
        url: "/images/projects/character-sheet.jpg",
        width: 1200,
        height: 630,
        alt: "Aperçu du portfolio Mahones Art",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <body className="paper-texture min-h-screen font-sans antialiased">
        <TopBar />
        <main>{children}</main>
      </body>
    </html>
  );
}