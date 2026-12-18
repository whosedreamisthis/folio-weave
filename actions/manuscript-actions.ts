"use server";

import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/db";
import { revalidatePath, updateTag } from "next/cache";

interface AddPartInput {
  manuscriptId: number | undefined;
  title?: string;
}

export const addPartAction = async ({
  manuscriptId,
  title = "Untitled Part",
}: AddPartInput) => {
  console.log("here");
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
    console.log("ADDED NEW PART", result);
    return { ok: true, part: result.part, childrenIds: result.childrenIds };
  } catch (error) {
    console.error("Failed to add part:", error);
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Failed to add part",
    };
  }
};
