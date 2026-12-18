"use client";
import { addPartAction } from "@/actions/manuscript-actions";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useManuscriptStore from "@/store/manuscriptStore";
import { Plus } from "lucide-react";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { ManuscriptChildKey, Part } from "@/types/manuscript";

export default function AddPartDropdownMenuItem() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const manuscript = useManuscriptStore((state) => state.manuscript);
  const setManuscript = useManuscriptStore((state) => state.setManuscript);
  const setActiveNode = useManuscriptStore((state) => state.setActiveNode);
  const setScrollToKey = useManuscriptStore((state) => state.setScrollToKey);

  function addPartHandler() {
    startTransition(async () => {
      const res = await addPartAction({
        manuscriptId: manuscript?.id,
        title: "New Part 4",
      });

      if (!res.ok) {
        console.log(res.error);
        return;
      }
      setManuscript((prev) => {
        if (!prev || !res.part) return prev;

        const partKey: ManuscriptChildKey = `part:${res.part.id}`;

        const newPart: Part = {
          id: res.part.id,
          title: res.part.title,
          chapterIds: [],
          // include any other required fields on Part (e.g. manuscriptId, order)
        };

        const nextChildrenIds: ManuscriptChildKey[] = prev.childrenIds.includes(
          partKey,
        )
          ? prev.childrenIds
          : [...prev.childrenIds, partKey];

        return {
          ...prev,
          parts: {
            ...prev.parts,
            [res.part.id]: newPart,
          },
          childrenIds: nextChildrenIds,
        };
      });
      if (res.part) {
        const newKey = `part:${res.part.id}`;
        setActiveNode(newKey);
        setScrollToKey(newKey);
        console.log("SET SCROLLTOKE", newKey);
      }
      router.refresh();
    });
  }

  return (
    <DropdownMenuItem onClick={addPartHandler}>
      <div className="flex gap-1 justify-start items-center">
        <Plus />
        <p>Add Part</p>
      </div>
    </DropdownMenuItem>
  );
}
