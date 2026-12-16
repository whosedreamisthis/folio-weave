"use client";
import { Suspense } from "react";
import Tiptap from "../TipTap/TipTap";
import { Scene } from "@/types/manuscript";
import useManuscriptStore from "@/store/manuscriptStore";
export default function SceneEditor({ sceneId }: { sceneId: number }) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  if (!manuscript) return "";
  const scene = manuscript.scenes[sceneId];
  return (
    <Suspense>
      <h1 className="font-bold text-2xl mx-8 mt-10">{scene.title}</h1>
      <Tiptap scene={scene} />
    </Suspense>
  );
}
