"use client";
import { addPartAction, addSceneAction } from "@/actions/manuscript-actions";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useManuscriptStore from "@/store/manuscriptStore";
import { Plus } from "lucide-react";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ManuscriptChildKey, Part, Scene } from "@/types/manuscript";

export default function AddSceneDropdownMenuItem({
  chapterId,
}: {
  chapterId: number;
}) {
  console.log("HERE 4", chapterId);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const manuscript = useManuscriptStore((state) => state.manuscript);
  const setManuscript = useManuscriptStore((state) => state.setManuscript);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);
  const setScrollToKey = useManuscriptStore((state) => state.setScrollToKey);

  function addSceneHandler() {
    startTransition(async () => {
      const res = await addSceneAction({
        chapterId,
        manuscriptId: manuscript?.id,
        title: "New Scene",
      });

      if (!res.ok) {
        console.log(res.error);
        return;
      }
    });
  }

  return (
    <DropdownMenuItem onClick={addSceneHandler}>
      <div className="flex gap-1 justify-start items-center">
        <Plus />
        <p>Add Scene</p>
      </div>
    </DropdownMenuItem>
  );
}
