"use client";
import { Manuscript, Scene } from "@/types/manuscript";
import useManuscriptStore from "@/store/manuscriptStore";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createNodeUrl } from "@/lib/manuscriptUtils";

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
  const activeNode = useManuscriptStore((state) => state.activeNode);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);

  useEffect(() => {
    setProjectId(projectId);
    setManuscript(manuscript);
  }, [projectId, manuscript, setProjectId, setManuscript]);

  useEffect(() => {
    if (!activeNode) {
      if (firstScene) {
        const nodeKey = `scene:${firstScene.id}`;
        setActiveNode(nodeKey);
      } else {
        const firstChild =
          manuscript &&
          manuscript.childrenIds &&
          manuscript.childrenIds.length > 0
            ? manuscript.childrenIds[0]
            : "";
        setActiveNode(firstChild);
      }
    }

    if (activeNode) {
      const [kind, id] = activeNode.split(":");
      const url = createNodeUrl(
        kind as "part" | "chapter" | "scene" | "character",
        Number(id),
        projectId,
      );
      console.log("kind", kind, "id", id);

      console.log("url", url);
      router.replace(url);
    }
  }, [firstScene, activeNode, setActiveNode, manuscript, projectId, router]);

  return <div>Create a scene.</div>;
}
