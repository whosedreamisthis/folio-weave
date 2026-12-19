import type { SceneStatus } from "@/lib/manuscript-enums";
export type Scene = {
  id: number;
  title: string;
  text: string;
  summary?: string | null;
  status?: SceneStatus;
};

export type Chapter = {
  id: number;
  title: string;
  sceneIds: number[];
};

export type Part = {
  id: number;
  title: string;
  chapterIds: number[];
};

export type ManuscriptChildKey = `part:${number}` | `chapter:${number}`;

export type Manuscript = {
  id: number;
  childrenIds: ManuscriptChildKey[];
  parts: Record<number, Part>;
  chapters: Record<number, Chapter>;
  scenes: Record<number, Scene>;
};
