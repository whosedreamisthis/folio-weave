import { Suspense } from "react";
import ManuscriptContent from "@/components/manuscript/ManuscriptContent";
import { getProjectById } from "../../../../actions/project-actions";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";

async function ManuscriptLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const { manuscript, firstScene } =
    await getManuscriptWithFirstScene(projectId);

  return (
    <ManuscriptContent
      manuscript={manuscript}
      firstScene={firstScene}
      projectId={projectId}
    />
  );
}
export default async function ManuscriptPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  return (
    <Suspense fallback="Loading manuscript...">
      <ManuscriptLoader params={params} />
    </Suspense>
  );
}
