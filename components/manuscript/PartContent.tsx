"use client";
import useManuscriptStore from "@/store/manuscriptStore";

export default function ChapterContent({ partId }: { partId: number }) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const part = manuscript?.parts[partId];
  return (
    <div className="w-full min-w-0 flex justify-end">
      <h1 className="flex-1 w-full font-bold text-2xl text-center">
        {part?.title ?? "Untitled Chapter"}
      </h1>
    </div>
  );
}
