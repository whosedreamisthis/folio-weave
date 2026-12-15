import type {
  ManuscriptChildKey,
  Manuscript,
  Chapter,
  Part,
} from "@/types/manuscript";

export function parseChildKey(key: ManuscriptChildKey): {
  kind: "part" | "chapter";
  id: number;
} {
  const [kind, rawId] = key.split(":");
  return {
    kind: kind as "part" | "chapter",
    id: Number(rawId),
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
