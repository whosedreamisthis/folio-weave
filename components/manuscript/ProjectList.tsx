import { Project } from "@/lib/generated/prisma/client";
import Link from "next/link";
import { getProjects } from "@/actions/project-actions";

export default async function ProjectList() {
  const projects = await getProjects();
  return (
    <ul>
      {projects.map((project: Project) => (
        <li key={project.id}>
          <Link href={`/projects/${project.id}/`}>{project.title}</Link>
        </li>
      ))}
    </ul>
  );
}
