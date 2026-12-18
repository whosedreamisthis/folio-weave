import { Suspense } from "react";
import ManuscriptContent from "@/components/manuscript/ManuscriptContent";

import { getProject } from "@/lib/manuscript-server";

async function CharacterLoader({
  params,
}: {
  params: Promise<{ projectId: string; characterId: number }>;
}) {
  const { characterId, projectId } = await params;
  const { characters } = await getProject(projectId);

  return (
    <CharacterContent
      character={characters}
      firstScene={firstScene}
      projectId={projectId}
    />
  );
}
export default async function CharacterPage({
  params,
}: {
  params: Promise<{ characterId: string }>;
}) {
  return (
    <Suspense fallback="Loading manuscript...">
      <CharacterLoader params={params} />
    </Suspense>
  );
}
