"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import type { Manuscript, ManuscriptChildKey } from "@/types/manuscript";
import { CharactersByGroup } from "@/types/character";
export async function getProjects() {
  return prisma.project.findMany({
    orderBy: { updatedAt: "desc" },
    select: {
      id: true,
      title: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function getProjectById(projectId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    include: {
      manuscript: {
        include: {
          parts: true,
          chapters: true,
          scenes: true,
        },
      },
      characters: true,
    },
  });

  if (!project) return null;

  const manuscript: Manuscript | null = project.manuscript
    ? {
        id: project.manuscript.id,
        childrenIds: project.manuscript.childrenIds as ManuscriptChildKey[],
        parts: Object.fromEntries(
          project.manuscript.parts.map((part) => [
            part.id,
            {
              id: part.id,
              title: part.title,
              chapterIds: part.chapterIds,
            },
          ]),
        ),
        chapters: Object.fromEntries(
          project.manuscript.chapters.map((chapter) => [
            chapter.id,
            {
              id: chapter.id,
              title: chapter.title,
              sceneIds: chapter.sceneIds,
            },
          ]),
        ),
        scenes: Object.fromEntries(
          project.manuscript.scenes.map((scene) => [
            scene.id,
            {
              id: scene.id,
              title: scene.title,
              text: scene.text,
              summary: scene.summary ?? undefined,
              status: scene.status,
            },
          ]),
        ),
      }
    : null;

  const characters: CharactersByGroup = {
    main: [],
    support: [],
  };

  for (const character of project.characters) {
    characters[character.group].push(character);
  }

  return {
    ...project,
    manuscript,
    characters,
  };
}

export async function createProject(title: string) {
  const project = await prisma.project.create({
    data: {
      title,
      manuscript: {
        create: { childrenIds: [] },
      },
    },
  });

  revalidatePath("/projects");
  return project;
}
