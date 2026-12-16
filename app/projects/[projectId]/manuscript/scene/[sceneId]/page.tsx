import SceneEditor from "@/components/manuscript/SceneEditor";
import { Suspense } from "react";

async function SceneLoader({
  params,
}: {
  params: Promise<{ sceneId: number }>;
}) {
  const { sceneId } = await params;
  return <SceneEditor sceneId={sceneId} />;
}

export default function ScenePage({
  params,
}: {
  params: Promise<{ sceneId: number }>;
}) {
  return (
    <Suspense fallback="Loading...">
      <SceneLoader params={params} />
    </Suspense>
  );
}
