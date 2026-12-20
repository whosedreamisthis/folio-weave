"use client";
import { addChapterAction } from "@/actions/manuscript-actions";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useManuscriptStore from "@/store/manuscriptStore";
import { Plus } from "lucide-react";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ManuscriptChildKey, Chapter } from "@/types/manuscript";

export default function AddChapterDropdownMenuItem({
  partId = null,
}: {
  partId: number | null;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const manuscript = useManuscriptStore((state) => state.manuscript);
  const setManuscript = useManuscriptStore((state) => state.setManuscript);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);
  const setScrollToKey = useManuscriptStore((state) => state.setScrollToKey);

  function addChapterHandler() {
    console.log("here");
    startTransition(async () => {
      const res = await addChapterAction({
        partId,
        manuscriptId: manuscript?.id,
        title: "New Chapter",
      });

      if (!res.ok) {
        console.log(res.error);
        return;
      }
      setManuscript((prev) => {
        if (!prev || !res.chapter) return prev;

        const chapterKey: ManuscriptChildKey = `chapter:${res.chapter.id}`;

        const newChapter: Chapter = {
          id: res.chapter.id,
          title: res.chapter.title,
          sceneIds: [],
          // include any other required fields on Part (e.g. manuscriptId, order)
        };

        const nextChildrenIds: ManuscriptChildKey[] = prev.childrenIds.includes(
          chapterKey,
        )
          ? prev.childrenIds
          : [...prev.childrenIds, chapterKey];

        return {
          ...prev,
          chapters: {
            ...prev.chapters,
            [res.chapter.id]: newChapter,
          },
          childrenIds: nextChildrenIds,
        };
      });
      if (res.chapter) {
        const newKey = `chapter:${res.chapter.id}`;
        setActiveNode(newKey);
        setScrollToKey(newKey);
      }
      router.refresh();
    });
  }

  return (
    <DropdownMenuItem onClick={addChapterHandler}>
      <div className="flex gap-1 justify-start items-center">
        <Plus />
        <p>Add Chapter</p>
      </div>
    </DropdownMenuItem>
  );
}
