import { supabase } from "@/lib/supabase";
import { GalleryTone, FrameRatio, ProjectCategory, ProjectItem, ProcessStage } from "@/types/project";

interface RawProcessStage {
  id: string;
  label: string;
  image: string;
  caption: string | null;
  sort_order: number;
}

interface RawProjectRow {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  medium: string;
  tone: GalleryTone;
  accent_color: string;
  frame_ratio: FrameRatio;
  cover_image: string;
  summary: string;
  artist_notes: string;
  showcase_images: string[] | null;
  project_process_stages?: RawProcessStage[];
}

const PROJECT_SELECT = `
  slug,
  title,
  year,
  category,
  medium,
  tone,
  accent_color,
  frame_ratio,
  cover_image,
  summary,
  artist_notes,
  showcase_images,
  project_process_stages (
    id,
    label,
    image,
    caption,
    sort_order
  )
`;

function mapProject(row: RawProjectRow): ProjectItem {
  const stages: ProcessStage[] = (row.project_process_stages ?? [])
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((s) => ({
      id: s.id,
      label: s.label,
      image: s.image,
      caption: s.caption ?? undefined,
    }));

    const showcase =
    row.showcase_images && row.showcase_images.length > 0
      ? row.showcase_images
      : [row.cover_image];

  return {
    slug: row.slug,
    title: row.title,
    year: row.year,
    category: row.category,
    medium: row.medium,
    tone: row.tone,
    accentColor: row.accent_color,
    frameRatio: row.frame_ratio,
    coverImage: row.cover_image,
    summary: row.summary,
    artistNotes: row.artist_notes,
    showcaseImages: showcase,
    processStages: stages.length > 0 ? stages : undefined,
  };
}

function hasSupabaseEnv(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getAllProjects(): Promise<ProjectItem[]> {
  "use cache";
  try {
    if (!hasSupabaseEnv()) {
      return [];
    }
    const { data, error } = await supabase
      .from("projects")
      .select(PROJECT_SELECT)
      .order("sort_order", { ascending: true });
  
    if (error) {
      console.error("Erreur de chargement des projets :", error.message);
      return [];
    }
  
    return (data as RawProjectRow[]).map(mapProject);
  
  } catch (error) {
    return [];
  }}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  "use cache";
  try {
    if (!hasSupabaseEnv()) {
      return null;
    }
    const { data, error } = await supabase
      .from("projects")
      .select(PROJECT_SELECT)
      .eq("slug", slug)
      .single();
  
    if (error || !data) {
      return null;
    }
  
    return mapProject(data as RawProjectRow);
  } catch {
    return null;
  }
}