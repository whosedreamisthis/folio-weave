"use client";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { isChapter, isManuscript, isPart } from "@/lib/manuscriptUtils";
import useManuscriptStore from "@/store/manuscriptStore";
import { Chapter, Manuscript, Part } from "@/types/manuscript";
import { ChevronsUpDown } from "lucide-react";
export default function ExpandAllDropdownMenu() {
  const setExpandedKeys = useManuscriptStore((state) => state.setExpandedKeys);
  const expandedKeys = useManuscriptStore((state) => state.expandedKeys);
  const manuscript = useManuscriptStore((state) => state.manuscript);

  const expandAll = (
    manuscript: Manuscript | null,
    root: Manuscript | Chapter | Part,
    level: number,
    keys: Set<string>,
  ): Set<string> | null | undefined => {
    if (!manuscript) return keys;
    if (isManuscript(root)) {
      root.childrenIds.forEach((childId) => {
        keys.add(childId);
        const [kind, rawId] = childId.split(":");
        const id = Number(rawId);

        if (kind === "part") {
          const part = manuscript.parts[id];
          if (!part) {
            return null;
          }
          return expandAll(manuscript, part, level + 1, keys);
        } else {
          const chapter = manuscript.chapters[id];
          if (!chapter) {
            return null;
          }
          return expandAll(manuscript, chapter, level + 1, keys);
        }
      });
    } else if (isPart(root)) {
      root.chapterIds.forEach((chapterId) => {
        const chapter = manuscript.chapters[chapterId];
        if (!chapter) return null;
        const nodeKey = `chapter:${chapterId}`;
        keys.add(nodeKey);
        expandAll(manuscript, chapter, level + 1, keys);
      });
    } else if (isChapter(root)) {
      root.sceneIds.forEach((sceneId) => {
        const nodeKey = `scene:${sceneId}`;
        keys.add(nodeKey);
      });
    }

    return keys;
  };

  return (
    <DropdownMenuItem
      onClick={() => {
        const keys = new Set<string>();
        expandAll(manuscript, manuscript as Manuscript, 1, keys);

        setExpandedKeys(keys);
      }}
    >
      <div className="flex gap-1 justify-start items-center">
        <ChevronsUpDown />
        <p>Expand all</p>
      </div>
    </DropdownMenuItem>
  );
}
