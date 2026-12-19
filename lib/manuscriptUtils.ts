// lib/manuscriptUtils.ts
import type {
  Manuscript,
  ManuscriptChildKey,
  Part,
  Chapter,
  Scene,
} from "@/types/manuscript";

export type RawManuscriptRecord = {
  id: number;
  projectId: string;
  childrenIds: string[];
  parts: Part[];
  chapters: Chapter[];
  scenes: Scene[];
};

export function toManuscriptMap(raw: RawManuscriptRecord): Manuscript {
  const parts: Record<number, Part> = {};
  for (const part of raw.parts) {
    parts[part.id] = {
      id: part.id,
      title: part.title,
      chapterIds: part.chapterIds,
    };
  }

  const chapters: Record<number, Chapter> = {};
  for (const chapter of raw.chapters) {
    chapters[chapter.id] = {
      id: chapter.id,
      title: chapter.title,
      sceneIds: chapter.sceneIds,
    };
  }

  const scenes: Record<number, Scene> = {};
  for (const scene of raw.scenes) {
    scenes[scene.id] = {
      id: scene.id,
      title: scene.title,
      text: scene.text,
      summary: scene.summary,
      status: scene.status,
    };
  }

  return {
    id: raw.id,
    childrenIds: raw.childrenIds as ManuscriptChildKey[],
    parts,
    chapters,
    scenes,
  };
}

export function isManuscript(
  node: Manuscript | Chapter | Part,
): node is Manuscript {
  return "childrenIds" in node;
}

export function isPart(node: Manuscript | Chapter | Part): node is Part {
  return "chapterIds" in node;
}

export function isChapter(node: Manuscript | Chapter | Part): node is Chapter {
  return "sceneIds" in node;
}

export function findFirstScene(
  manuscript: Manuscript | null | undefined,
  root: Manuscript | Chapter | Part | null | undefined,
): Scene | null {
  if (!manuscript || !root) return null;

  if (isManuscript(root)) {
    for (const key of root.childrenIds) {
      const [kind, rawId] = key.split(":");
      const id = Number(rawId);
      const nextNode =
        kind === "part" ? manuscript.parts[id] : manuscript.chapters[id];

      const found = findFirstScene(manuscript, nextNode);
      if (found) return found;
    }
    return null;
  }

  if (isPart(root)) {
    for (const chapterId of root.chapterIds) {
      const chapter = manuscript.chapters[chapterId];
      const found = findFirstScene(manuscript, chapter);
      if (found) return found;
    }
    return null;
  }

  if (isChapter(root)) {
    for (const sceneId of root.sceneIds) {
      const scene = manuscript.scenes[sceneId];
      if (scene) return scene;
    }
    return null;
  }

  return null;
}

export const createNodeUrl = (
  type: "part" | "chapter" | "scene" | "character",
  id: number,
  projectId: string,
) => {
  let urlEnd = "";
  let url = "";
  switch (type) {
    case "chapter":
      urlEnd = `/chapter/${id}`;
      url = `/projects/${projectId}/manuscript/${urlEnd}`;
      break;
    case "part":
      urlEnd = `/part/${id}`;
      url = `/projects/${projectId}/manuscript/${urlEnd}`;
      break;
    case "scene":
      urlEnd = `/scene/${id}`;
      url = `/projects/${projectId}/manuscript/${urlEnd}`;
      break;
    case "character":
      urlEnd = `/character/${id}`;
      url = `/projects/${projectId}/${urlEnd}`;
      break;
    default:
      throw new Error("invalid manuscript item type");
  }

  return url;
};

export function parseChildKey(key: string) {
  const [kind, id]: [string, string] = key.split(":") as [string, string];
  return { kind, id: Number(id) };
}
