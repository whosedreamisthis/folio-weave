"use client";
import { Manuscript, Scene } from "@/types/manuscript";
import useManuscriptStore from "@/store/manuscriptStore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectContent({
  manuscript,
  firstScene,
  projectId,
}: {
  manuscript: Manuscript | null;
  firstScene: Scene | null;
  projectId: string;
}) {
  const router = useRouter();
  const setProjectId = useManuscriptStore((state) => state.setProjectId);
  const setManuscript = useManuscriptStore((state) => state.setManuscript);

  useEffect(() => {
    setProjectId(projectId);
    setManuscript(manuscript);
  }, [projectId, manuscript, setProjectId, setManuscript]);

  useEffect(() => {
    if (firstScene) {
      const url = `http://localhost:3000/projects/${projectId}/manuscript/scene/${firstScene.id}`;
      router.replace(url);
    }
  }, [firstScene]);

  return <div>Create a scene.</div>;
}
