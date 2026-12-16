// app/projects/[projectId]/chapters/[chapterId]/page.tsx
import { Suspense } from "react";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";
import ManuscriptStoreSync from "@/components/manuscript/ManuscriptStoreSync";
import ChapterContent from "@/components/manuscript/ChapterContent";

async function ChapterLoader({
  params,
}: {
  params: Promise<{ projectId: string; chapterId: string }>;
}) {
  const { projectId, chapterId } = await params;
  const numericChapterId = Number(chapterId);

  if (!Number.isInteger(numericChapterId) || numericChapterId <= 0) {
    return <div className="p-4">Invalid chapter ID.</div>;
  }

  const { manuscript } = await getManuscriptWithFirstScene(projectId);

  return (
    <>
      <ManuscriptStoreSync manuscript={manuscript} projectId={projectId} />
      <ChapterContent chapterId={numericChapterId} />
    </>
  );
}

export default function ChapterPage({
  params,
}: {
  params: Promise<{ projectId: string; chapterId: string }>;
}) {
  return (
    <Suspense fallback="Loading...">
      <ChapterLoader params={params} />
    </Suspense>
  );
}
