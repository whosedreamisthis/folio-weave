import { Suspense } from "react";

import ProjectContent from "@/components/manuscript/ProjectContent";

import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";

async function ProjectLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const { manuscript, firstScene } =
    await getManuscriptWithFirstScene(projectId);
  console.log("start", manuscript);
  return (
    <ProjectContent
      manuscript={manuscript}
      firstScene={firstScene}
      projectId={projectId}
    />
  );
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  return (
    <Suspense fallback="Loading manuscript...">
      <ProjectLoader params={params} />
    </Suspense>
  );
}
