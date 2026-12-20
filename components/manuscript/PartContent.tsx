"use client";
import useManuscriptStore from "@/store/manuscriptStore";
import SceneEditor from "./SceneEditor";
import ChapterContent from "./ChapterContent";

export default function PartContent({ partId }: { partId: number }) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const part = manuscript?.parts[partId];

  return (
    <div className="w-full min-w-0 flex justify-end flex-col gap-5 mt-3">
      <h1 className="flex-1 w-full font-bold text-4xl text-center">
        {part?.title ?? "Untitled Chapter"}
      </h1>
      <div className="mb-10">
        {part?.chapterIds.map((id) => (
          <ChapterContent key={id} chapterId={id} align="left" />
        ))}
      </div>
    </div>
  );
}
