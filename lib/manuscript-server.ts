// lib/manuscript-server.ts
import "server-only";
import { cache } from "react";
import { cacheLife, cacheTag, updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import { findFirstScene, toManuscriptMap } from "@/lib/manuscriptUtils";

export const getManuscriptWithFirstScene = cache(async (projectId: string) => {
  "use cache";
  cacheLife("hours");
  if (!projectId) {
    return { manuscript: null, firstScene: null };
  }

  const raw = await prisma.manuscript.findUnique({
    where: { projectId },
    include: {
      parts: true,
      chapters: true,
      scenes: true,
    },
  });

  if (!raw) {
    return { manuscript: null, firstScene: null };
  }

  const manuscript = toManuscriptMap(raw);
  const firstScene = findFirstScene(manuscript, manuscript);
  cacheTag(`manuscript-${manuscript.id}`);

  return { manuscript, firstScene };
});
