"use client";
import { useRouter } from "next/navigation";
import useManuscriptStore from "@/store/manuscriptStore";
import {
  isManuscript,
  isChapter,
  isPart,
  findFirstScene,
} from "@/lib/manuscriptUtils";
import { Scene, Manuscript, Part, Chapter } from "@/types/manuscript";
import SceneEditor from "./SceneEditor";
import { useEffect } from "react";
export default function ManuscriptContent({
  manuscript,
  firstScene,
  projectId,
}: {
  manuscript: Manuscript | null;
  firstScene: Scene | null;
  projectId: string;
}) {
  // console.log("first scene", firstScene?.title);
  // useEffect(() => {
  //   setProjectId(projectId);
  // }, [projectId]);
  // return <SceneEditor sceneId={firstScene.id} />;
  return <div>manuscript content</div>;
}
