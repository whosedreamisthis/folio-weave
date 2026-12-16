"use client";
import useManuscriptStore from "@/store/manuscriptStore";

export default function ChapterContent({ chapterId }: { chapterId: number }) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const chapter = manuscript?.chapters[chapterId];
  return (
    <div className="w-full min-w-0 flex justify-end">
      <h1 className="flex-1 w-full font-bold text-2xl text-center">
        {chapter?.title ?? "Untitled Chapter"}
      </h1>
    </div>
  );
}
