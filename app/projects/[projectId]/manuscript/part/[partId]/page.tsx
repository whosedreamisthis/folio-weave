// app/projects/[projectId]/chapters/[chapterId]/page.tsx
import { Suspense } from "react";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";
import ManuscriptStoreSync from "@/components/manuscript/ManuscriptStoreSync";
import PartContent from "@/components/manuscript/PartContent";

async function PartLoader({
  params,
}: {
  params: Promise<{ projectId: string; partId: string }>;
}) {
  const { projectId, partId } = await params;
  const numericPartId = Number(partId);

  if (!Number.isInteger(numericPartId) || numericPartId <= 0) {
    return <div className="p-4">Invalid part ID.</div>;
  }

  const { manuscript } = await getManuscriptWithFirstScene(projectId);

  return (
    <>
      <ManuscriptStoreSync manuscript={manuscript} projectId={projectId} />
      <PartContent partId={numericPartId} />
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
      <PartLoader params={params} />
    </Suspense>
  );
}
