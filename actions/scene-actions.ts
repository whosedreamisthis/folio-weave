"use server";

import { prisma } from "@/lib/db";

export async function saveSceneText(sceneId: number, text: string) {
  await prisma.scene.update({
    where: { id: sceneId },
    data: { text },
  });
}
