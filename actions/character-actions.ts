// app/actions/characters.ts (or lib/character-actions.ts)
"use server";

import { revalidatePath, updateTag } from "next/cache";
import { prisma } from "@/lib/db";
import type { CharacterGroup, Gender } from "@/lib/generated/prisma/enums";

export type CharacterPatch = Partial<{
  name: string;
  gender: Gender;
  age: number;
  location: string;
  group: CharacterGroup;
  role: string;
  occupation: string;
  goal: string;
  appearance: string;
  personality: string;
  habits: string;
  background: string;
  internalConflicts: string;
  externalConflicts: string;
}>;

export async function updateCharacter(
  characterId: number,
  patch: CharacterPatch,
) {
  const updated = await prisma.character.update({
    where: { id: characterId },
    data: patch,
  });

  updateTag(`characters-${updated.projectId}`);
  return updated;
}

export async function createCharacter(
  projectId: string,

  group: CharacterGroup,
) {
  const character = await prisma.character.create({
    data: {
      name: "New Character",
      projectId,
      group,
    },
  });
  updateTag(`characters-${projectId}`);

  return character;
}
