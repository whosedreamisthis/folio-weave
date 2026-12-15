import { Suspense } from "react";
import ProjectList from "@/components/manuscript/ProjectList";

export default async function ProjectsPage() {
  return (
    <Suspense fallback="Loading projects...">
      <ProjectList />
    </Suspense>
  );
}
