import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";
import { PrismaClient, SceneStatus } from "../lib/generated/prisma/client";

for (const file of [".env.local", ".env"]) {
  const envPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

async function main() {
  const { prisma } = await import("../lib/db");
  const { initialManuscriptStore } = await import("../data/manuscript");
  const { parseChildKey } = await import("../lib/manuscriptUtils");

  try {
    const existingCount = await prisma.project.count();
    if (existingCount > 0) {
      console.log(
        `Database already contains ${existingCount} project(s); skipping seed.`,
      );
      return;
    }

    const seeded = await prisma.$transaction(async (tx) => {
      const project = await tx.project.create({
        data: {
          title: "The Crossing",
          manuscript: {
            create: {
              childrenIds: [],
            },
          },
        },
        include: {
          manuscript: true,
        },
      });

      const manuscriptId = project.manuscript!.id;

      const sceneIdMap = new Map<number, number>();
      const scenes = Object.values(initialManuscriptStore.scenes).sort(
        (a, b) => a.id - b.id,
      );
      for (const scene of scenes) {
        const summary = "summary" in scene ? (scene.summary ?? null) : null;
        const status =
          (scene.status as SceneStatus | undefined) ?? SceneStatus.draft;
        const created = await tx.scene.create({
          data: {
            title: scene.title,
            text: scene.text,
            summary,
            status,
            manuscriptId,
          },
        });
        sceneIdMap.set(scene.id, created.id);
      }

      const chapterIdMap = new Map<number, number>();
      const chapters = Object.values(initialManuscriptStore.chapters).sort(
        (a, b) => a.id - b.id,
      );
      for (const chapter of chapters) {
        const created = await tx.chapter.create({
          data: {
            title: chapter.title,
            sceneIds: chapter.sceneIds.map((oldId) => {
              const newId = sceneIdMap.get(oldId);
              if (newId === undefined) {
                throw new Error(`Missing mapped scene ID for ${oldId}`);
              }
              return newId;
            }),
            manuscriptId,
          },
        });
        chapterIdMap.set(chapter.id, created.id);
      }

      const partIdMap = new Map<number, number>();
      const parts = Object.values(initialManuscriptStore.parts).sort(
        (a, b) => a.id - b.id,
      );
      for (const part of parts) {
        const created = await tx.part.create({
          data: {
            title: part.title,
            chapterIds: part.chapterIds.map((oldId) => {
              const newId = chapterIdMap.get(oldId);
              if (newId === undefined) {
                throw new Error(`Missing mapped chapter ID for ${oldId}`);
              }
              return newId;
            }),
            manuscriptId,
          },
        });
        partIdMap.set(part.id, created.id);
      }

      const remappedChildrenIds =
        initialManuscriptStore.manuscript.childrenIds.map((key) => {
          const { kind, id } = parseChildKey(key);
          const mappedId =
            kind === "part" ? partIdMap.get(id) : chapterIdMap.get(id);
          if (mappedId === undefined) {
            throw new Error(`Missing mapped ${kind} ID for ${id}`);
          }
          return `${kind}:${mappedId}`;
        });

      await tx.manuscript.update({
        where: { id: manuscriptId },
        data: { childrenIds: remappedChildrenIds },
      });

      return tx.project.findUniqueOrThrow({
        where: { id: project.id },
        include: {
          manuscript: {
            include: {
              parts: true,
              chapters: true,
              scenes: true,
            },
          },
        },
      });
    });

    console.log("Seeded project:", JSON.stringify(seeded, null, 2));
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
