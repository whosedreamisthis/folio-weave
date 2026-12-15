import { Suspense } from "react";
import ManuscriptContent from "@/components/manuscript/ManuscriptContent";
import { getProjectById } from "../../actions";
import { getManuscriptWithFirstScene } from "@/lib/manuscript-server";

async function ManuscriptLoader({
  params,
}: {
  params: Promise<{ projectId: string }>;
}) {
  const { projectId } = await params;
  const { manuscript, firstScene } =
    await getManuscriptWithFirstScene(projectId);
  console.log("HERE", firstScene?.title);
  return <ManuscriptContent manuscript={manuscript} firstScene={firstScene} />;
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
