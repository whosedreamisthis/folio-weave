"use server";

import { prisma } from "@/lib/db";
import { updateTag } from "next/cache";

export async function saveSceneText(
  sceneId: number,
  text: string,
  manuscriptId: number,
) {
  await prisma.scene.update({
    where: { id: sceneId },
    data: { text },
  });

  updateTag(`manuscript-${manuscriptId}`);
}
