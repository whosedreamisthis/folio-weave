import { Project } from "@/lib/generated/prisma/client";
import Link from "next/link";
import { getProjects } from "@/actions/project-actions";
import { connection } from "next/server";

export default async function ProjectList() {
  await connection();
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
