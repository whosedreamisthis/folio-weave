import { Suspense } from "react";
import CharacterContent from "@/components/characters/CharacterContent";

import { getProject } from "@/lib/manuscript-server";
import CharacterStoreSync from "@/components/characters/CharacterStoreSync";

async function CharacterLoader({
  params,
}: {
  params: Promise<{ projectId: string; characterId: number }>;
}) {
  const { characterId, projectId } = await params;
  const { characters } = await getProject(projectId);

  return (
    <>
      <CharacterStoreSync characters={characters} projectId={projectId} />
      <CharacterContent character={characters[characterId]} />
    </>
  );
}
export default async function CharacterPage({
  params,
}: {
  params: Promise<{ characterId: number; projectId: string }>;
}) {
  return (
    <Suspense fallback="Loading manuscript...">
      <CharacterLoader params={params} />
    </Suspense>
  );
}
