"use client";
import { Suspense } from "react";
import Tiptap from "../TipTap/TipTap";
import { Scene } from "@/types/manuscript";
import useManuscriptStore from "@/store/manuscriptStore";
import SearchPanel from "../TipTap/SearchPanel";
import { useManuscriptEditor } from "@/context/EditorContext";
export default function SceneEditor({ sceneId }: { sceneId: number }) {
  const { setIsSearchPanelOpen, isSearchPanelOpen, editor } =
    useManuscriptEditor();

  const manuscript = useManuscriptStore((state) => state.manuscript);
  if (!manuscript) return "";
  const scene = manuscript.scenes[sceneId];
  return (
    <Suspense>
      <h1 className="font-bold text-2xl mx-8 mt-3">{scene.title}</h1>

      {isSearchPanelOpen && (
        <SearchPanel
          editor={editor}
          onClose={() => {
            setIsSearchPanelOpen(false);
          }}
        />
      )}

      <Tiptap scene={scene} />
    </Suspense>
  );
}
