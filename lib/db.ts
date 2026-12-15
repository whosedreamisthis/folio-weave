import Dexie, { type EntityTable } from "dexie";
import { Part, Chapter, Scene, Manuscript } from "../types/manuscript";
import { ManuscriptStore } from "@/types/manuscript";

class ManuscriptDB extends Dexie {
  manuscript!: EntityTable<Manuscript, "id">;
  parts!: EntityTable<Part, "id">;
  chapters!: EntityTable<Chapter, "id">;
  scenes!: EntityTable<Scene, "id">;

  constructor() {
    super("NovelManuscriptDB");
    this.version(1).stores({
      manuscript: "id",
      parts: "id",
      chapters: "id",
      scenes: "id, status",
    });
  }
}

export async function loadManuscriptStore(
  manuscriptId = 1,
): Promise<ManuscriptStore | null> {
  const [manuscript, partsList, chaptersList, scenesList] = await Promise.all([
    db.manuscript.get(manuscriptId),
    db.parts.toArray(),
    db.chapters.toArray(),
    db.scenes.toArray(),
  ]);

  if (!manuscript) return null;

  const toRecord = <T extends { id: number }>(items: T[]): Record<number, T> =>
    items.reduce<Record<number, T>>((acc, item) => {
      acc[item.id] = item;
      return acc;
    }, {});

  return {
    manuscript,
    parts: toRecord(partsList),
    chapters: toRecord(chaptersList),
    scenes: toRecord(scenesList),
  };
}

export async function saveSceneEdit(
  sceneId: number,
  patch: Partial<Pick<Scene, "title" | "text" | "summary" | "status">>,
) {
  await db.scenes.update(sceneId, patch);
}

export async function saveFullStore(store: ManuscriptStore) {
  await db.transaction(
    "rw",
    db.manuscript,
    db.parts,
    db.chapters,
    db.scenes,
    async () => {
      await Promise.all([
        db.manuscript.put(store.manuscript),
        db.parts.bulkPut(Object.values(store.parts)),
        db.chapters.bulkPut(Object.values(store.chapters)),
        db.scenes.bulkPut(Object.values(store.scenes)),
      ]);
    },
  );
}

export async function seedInitialManuscriptIfEmpty(
  initialStore: ManuscriptStore,
): Promise<void> {
  await db.transaction(
    "rw",
    db.manuscript,
    db.parts,
    db.chapters,
    db.scenes,
    async () => {
      const existing = await db.manuscript.get(initialStore.manuscript.id);
      if (existing) return;

      await Promise.all([
        db.manuscript.put(initialStore.manuscript),
        db.parts.bulkPut(Object.values(initialStore.parts)),
        db.chapters.bulkPut(Object.values(initialStore.chapters)),
        db.scenes.bulkPut(Object.values(initialStore.scenes)),
      ]);
    },
  );
}

export const db = new ManuscriptDB();
