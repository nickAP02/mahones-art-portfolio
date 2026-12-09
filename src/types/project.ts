export type ProjectCategory = "bd" | "illustration" | "personnages" | "animation";
export type GalleryTone = "light" | "warm" | "dark";
export type FrameRatio = "portrait" | "landscape" | "wide";

export interface ProcessStage {
  id: string;
  label: string;
  image: string;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  medium: string;
  tone: GalleryTone;
  accentColor: string;
  frameRatio: FrameRatio;
  coverImage: string;
  summary: string;
  artistNotes: string;
  showcaseImages: string[];
  processStages?: ProcessStage[];
}