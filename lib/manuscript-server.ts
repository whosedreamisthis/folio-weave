// lib/manuscript-server.ts
import "server-only";
import { cache } from "react";
import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/db";
import { findFirstScene, toManuscriptMap } from "@/lib/manuscriptUtils";
import type { Character, CharactersByGroup } from "@/types/character";

export const getProject = cache(async (projectId: string) => {
  "use cache";
  cacheLife("hours");

  if (!projectId) {
    return { manuscript: null, firstScene: null, characters: emptyCharacters };
  }

  cacheTag(`characters-${projectId}`);

  const [raw, rawCharacters] = await Promise.all([
    prisma.manuscript.findUnique({
      where: { projectId },
      include: {
        parts: true,
        chapters: true,
        scenes: true,
      },
    }),
    prisma.character.findMany({
      where: { projectId },
    }),
  ]);

  const characters: Record<number, Character> = {};
  for (const character of rawCharacters) {
    characters[character.id] = character;
  }

  if (!raw) {
    return { manuscript: null, firstScene: null, characters };
  }

  cacheTag(`manuscript-${raw.id}`);

  const manuscript = toManuscriptMap(raw);
  const firstScene = findFirstScene(manuscript, manuscript);

  return { manuscript, firstScene, characters };
});
