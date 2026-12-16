import { Suspense } from "react";
import ManuscriptContent from "@/components/manuscript/ManuscriptContent";
import ProjectContent from "@/components/manuscript/ProjectContent";
import { getProjectById } from "@/actions/project-actions";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";

async function ProjectLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const { manuscript, firstScene } =
    await getManuscriptWithFirstScene(projectId);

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
