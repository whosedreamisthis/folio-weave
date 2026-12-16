import { Suspense } from "react";
import Tiptap from "../TipTap";
import { Scene } from "@/types/manuscript";

export default function SceneEditor({ scene }: { scene: Scene }) {
  return (
    <Suspense>
      <h1 className="font-bold text-2xl mx-8 mt-10">{scene.title}</h1>
      <Tiptap scene={scene} />
    </Suspense>
  );
}
