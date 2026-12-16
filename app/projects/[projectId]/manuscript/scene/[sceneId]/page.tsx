// app/projects/[projectId]/chapters/[chapterId]/page.tsx
import { Suspense } from "react";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";
import ManuscriptStoreSync from "@/components/manuscript/ManuscriptStoreSync";
import SceneEditor from "@/components/manuscript/SceneEditor";

async function SceneLoader({
  params,
}: {
  params: Promise<{ projectId: string; sceneId: string }>;
}) {
  const { projectId, sceneId } = await params;
  const numericSceneId = Number(sceneId);

  if (!Number.isInteger(numericSceneId) || numericSceneId <= 0) {
    return <div className="p-4">Invalid scene ID.</div>;
  }

  const { manuscript } = await getManuscriptWithFirstScene(projectId);

  return (
    <>
      <ManuscriptStoreSync manuscript={manuscript} projectId={projectId} />
      <SceneEditor sceneId={numericSceneId} />
    </>
  );
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ projectId: string; sceneId: string }>;
}) {
  return (
    <Suspense fallback="Loading...">
      <SceneLoader params={params} />
    </Suspense>
  );
}
