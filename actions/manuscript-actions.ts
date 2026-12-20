"use server";

import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/db";
import { revalidatePath, updateTag } from "next/cache";

interface AddInput {
  manuscriptId: number | undefined;
  title?: string;
}

interface AddChapterInput extends AddInput {
  partId?: number | null;
}

interface AddSceneInput extends AddInput {
  chapterId: number;
}

interface UpdateTitleInput {
  manuscriptId: number | undefined;
  title: string;
  itemType: "chapter" | "part" | "scene";
  itemId: number;
}

export const addPartAction = async ({
  manuscriptId,
  title = "Untitled Part",
}: AddInput) => {
  if (!manuscriptId) {
    return { ok: false as const, error: "Missing manuscriptId" };
  }
  try {
    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const manuscript = await tx.manuscript.findUnique({
          where: { id: manuscriptId },
          select: { id: true, childrenIds: true },
        });

        if (!manuscript) {
          throw new Error("Manuscript not found");
        }

        const part = await tx.part.create({
          data: {
            title,
            manuscriptId,
          },
        });

        if (!part) {
          throw new Error("Failed to add part");
        }

        const partKey = `part:${part.id}`;
        const updatedChildrenIds = manuscript.childrenIds.includes(partKey)
          ? manuscript.childrenIds
          : [...manuscript.childrenIds, partKey];

        const updatedManuscript = await tx.manuscript.update({
          where: { id: manuscriptId },
          data: {
            childrenIds: updatedChildrenIds,
          },
        });
        updateTag(`manuscript-${manuscript.id}`);

        return { part, childrenIds: updatedManuscript.childrenIds };
      },
    );

    return { ok: true, part: result.part, childrenIds: result.childrenIds };
  } catch (error) {
    console.error("Failed to add part:", error);
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to add part",
    };
  }
};

export const addChapterAction = async ({
  partId = null,
  manuscriptId,
  title = "Untitled Chapter",
}: AddChapterInput) => {
  if (!manuscriptId) {
    return { ok: false as const, error: "Missing manuscriptId" };
  }
  try {
    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        let part;
        if (partId) {
          part = await tx.part.findUnique({
            where: { id: partId },
            select: { id: true, chapterIds: true },
          });
        }
        const manuscript = await tx.manuscript.findUnique({
          where: { id: manuscriptId },
          select: { id: true, childrenIds: true },
        });

        if (!manuscript) {
          throw new Error("Manuscript not found");
        }

        const chapter = await tx.chapter.create({
          data: {
            title,
            manuscriptId,
          },
        });

        if (!chapter) {
          throw new Error("Failed to add part");
        }

        if (partId) {
          const updatedChapterIds = part.chapterIds.includes(chapter.id)
            ? part.chapterIds
            : [...part.chapterIds, chapter.id];

          await tx.part.update({
            where: { id: part.id },
            data: {
              chapterIds: updatedChapterIds,
            },
          });
        } else {
          const chapterKey = `chapter:${chapter.id}`;
          const updatedChildrenIds = manuscript.childrenIds.includes(chapterKey)
            ? manuscript.childrenIds
            : [...manuscript.childrenIds, chapterKey];

          await tx.manuscript.update({
            where: { id: manuscriptId },
            data: {
              childrenIds: updatedChildrenIds,
            },
          });
        }
        updateTag(`manuscript-${manuscript.id}`);

        return { chapter };
      },
    );

    return {
      ok: true,
      chapter: result.chapter,
      childrenIds: result.childrenIds,
    };
  } catch (error) {
    console.error("Failed to add chapter:", error);
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to add chapter",
    };
  }
};

export const addSceneAction = async ({
  chapterId,
  manuscriptId,
  title = "Untitled Scene",
}: AddSceneInput) => {
  console.log("HERE 1");
  if (!manuscriptId) {
    return { ok: false as const, error: "Missing manuscriptId" };
  }
  if (!chapterId) {
    return { ok: false as const, error: "Missing chapterId" };
  }
  try {
    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const chapter = await tx.chapter.findUnique({
          where: { id: chapterId },
          select: { id: true, sceneIds: true },
        });
        console.log("found chapter", chapter);

        const manuscript = await tx.manuscript.findUnique({
          where: { id: manuscriptId },
          select: { id: true, childrenIds: true },
        });

        if (!manuscript) {
          throw new Error("Manuscript not found");
        }

        const scene = await tx.scene.create({
          data: {
            title,
            manuscriptId,
          },
        });

        if (!scene) {
          throw new Error("Failed to add scene");
        }
        const updatedSceneIds = chapter?.sceneIds.includes(scene.id)
          ? chapter.sceneIds
          : [...chapter.sceneIds, scene.id];

        await tx.chapter.update({
          where: { id: chapter.id },
          data: {
            sceneIds: updatedSceneIds,
          },
        });

        updateTag(`manuscript-${manuscript.id}`);

        return { scene, updatedSceneIds };
      },
    );

    return {
      ok: true,
      scene: result.scene,
      sceneIds: result.sceneIds,
    };
  } catch (error) {
    console.error("Failed to add chapter:", error);
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to add chapter",
    };
  }
};

export const updateTitleAction = async ({
  manuscriptId,
  title,
  itemId,
  itemType,
}: UpdateTitleInput) => {
  if (!manuscriptId) {
    return { ok: false as const, error: "Missing manuscriptId" };
  }
  try {
    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const manuscript = await tx.manuscript.findUnique({
          where: { id: manuscriptId },
          select: { id: true, childrenIds: true },
        });

        if (!manuscript) {
          throw new Error("Manuscript not found");
        }
        let item;

        switch (itemType) {
          case "part":
            item = await tx.part.update({
              where: { id: itemId },
              data: { title },
            });
            break;
          case "chapter":
            item = await tx.chapter.update({
              where: { id: itemId },
              data: { title },
            });
            break;
          case "scene":
            item = await tx.scene.update({
              where: { id: itemId },
              data: { title },
            });
            break;
        }
        if (!item) {
          throw new Error(`Failed to update ${itemType}`);
        }

        updateTag(`manuscript-${manuscript.id}`);

        return { [itemType]: item };
      },
    );

    return { ok: true, [itemType]: result.item };
  } catch (error) {
    console.error("Failed to add part:", error);
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to add part",
    };
  }
};
