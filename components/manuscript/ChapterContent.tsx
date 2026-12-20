"use client";
import useManuscriptStore from "@/store/manuscriptStore";
import SceneEditor from "./SceneEditor";

export default function ChapterContent({
  chapterId,
  align = "center",
}: {
  chapterId: number;
  align: "center" | "left";
}) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const chapter = manuscript?.chapters[chapterId];

  return (
    <div className="w-full min-w-0 flex justify-end flex-col gap-5 mt-3">
      <h1
        className={`flex-1 w-full font-bold text-3xl ${align === "center" ? "text-center" : "text-start"} ml-7`}
      >
        {chapter?.title ?? "Untitled Chapter"}
      </h1>
      <div className="mb-10">
        {chapter?.sceneIds.map((id) => (
          <SceneEditor key={id} sceneId={id} />
        ))}
      </div>
    </div>
  );
}
