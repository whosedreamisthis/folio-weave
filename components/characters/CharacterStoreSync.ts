// components/manuscript/ManuscriptStoreSync.tsx
"use client";

import { useEffect } from "react";
import useManuscriptStore from "@/store/manuscriptStore";
import type { Character } from "@/types/character";

export default function CharacterStoreSync({
  characters,
  projectId,
}: {
  characters: Record<number, Character>;
  projectId: string;
}) {
  const setCharacters = useManuscriptStore((state) => state.setCharacters);
  const setProjectId = useManuscriptStore((state) => state.setProjectId);

  useEffect(() => {
    if (characters) {
      setCharacters(characters);
    }
    setProjectId(projectId);
  }, [characters, setCharacters, projectId, setProjectId]);

  return null;
}
