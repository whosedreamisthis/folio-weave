"use client";
import { useState, useRef, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import useManuscriptStore from "@/store/manuscriptStore";
import { createNodeUrl } from "@/lib/manuscriptUtils";
import { useManuscriptEditor } from "@/context/EditorContext";
import { Input } from "@/components/ui/input";
import { updateTitleAction } from "@/actions/manuscript-actions";
import { Chapter, Part, Scene } from "@/types/manuscript";
import PartDropdownMenu from "@/components/manuscript/drop-down-menus/PartDropdownMenu";
import ChapterDropdownMenu from "@/components/manuscript/drop-down-menus/ChapterDropdownMenu";
import SceneDropdownMenu from "@/components/manuscript/drop-down-menus/SceneDropdownMenu";

interface SidebarManuscriptHeadProps {
  icon: LucideIcon;
  title: string;
  id: number;
  type: "chapter" | "part" | "scene";
  level: number;
  isExpandable?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
  setActive?: () => void;
  isActive?: boolean;
}
export default function SidebarManuscriptHead({
  icon: Icon,
  title,
  id,
  type,
  level,
  isExpandable,
  isExpanded,
  onToggle,
  setActive,
  isActive,
}: SidebarManuscriptHeadProps) {
  const manuscript = useManuscriptStore((state) => state.manuscript);
  const setManuscript = useManuscriptStore((state) => state.setManuscript);

  const projectId = useManuscriptStore((state) => state.projectId);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [draftTitle, setDraftTitle] = useState<string>(title);
  const router = useRouter();
  const { setIsSearchPanelOpen } = useManuscriptEditor();
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!editingKey) return;

    inputRef.current?.focus();
    inputRef.current?.select();
  }, [editingKey]);

  function cancelEditing() {
    setDraftTitle(title);
    setEditingKey(null);
  }
  function clickHandler() {
    if (editingKey) return;
    const url = createNodeUrl(type, id, projectId);
    router.replace(url);
    setIsSearchPanelOpen(false);

    if (setActive) setActive();
  }

  function updateTitleHandler() {
    const trimmed = draftTitle.trim();
    const manuscriptId = manuscript?.id;
    if (!manuscriptId) {
      setEditingKey(null);
      return;
    }

    if (!trimmed || trimmed === title) {
      setDraftTitle(title);
      setEditingKey(null);
      return;
    }

    const keyMap = {
      part: "parts",
      chapter: "chapters",
      scene: "scenes",
    } as const;
    const collectionKey = keyMap[type];
    const previousTitle = manuscript[collectionKey][id]?.title ?? title;

    const setStoreTitle = (nextTitle: string) => {
      setManuscript((prev) => {
        if (!prev) return prev;
        const target = prev[collectionKey][id];
        if (!target) return prev;

        return {
          ...prev,
          [collectionKey]: {
            ...prev[collectionKey],
            [id]: {
              ...target,
              title: nextTitle,
            },
          },
        };
      });
    };

    // 1. Optimistically update store & close input immediately
    setStoreTitle(trimmed);
    setEditingKey(null);

    // 2. Persist on server; roll back if it fails
    startTransition(async () => {
      const res = await updateTitleAction({
        manuscriptId,
        title: trimmed,
        itemId: id,
        itemType: type,
      });

      if (!res.ok) {
        console.log(res.error);
        setStoreTitle(previousTitle);
        setDraftTitle(previousTitle);
      }
    });
  }

  return (
    <div
      onClick={clickHandler}
      style={{ paddingLeft: `${level * 1.5}rem` }}
      className={`w-full min-w-0 flex items-center justify-between text-sm cursor-pointer pr-2 rounded-md ${
        isActive ? "text-white bg-primary" : "text-black bg-secondary/50"
      }`}
    >
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <div
          className="shrink-0"
          onClick={(e) => {
            if (isExpandable && onToggle) {
              e.stopPropagation();
              onToggle();
            }
          }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {isExpandable && isHovering ? (
            isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )
          ) : (
            <Icon size={16} />
          )}
        </div>

        {editingKey ? (
          <input
            ref={inputRef}
            className="w-full min-w-0 flex-1 bg-white text-black px-1 rounded"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onBlur={updateTitleHandler}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                cancelEditing();
                return;
              }
              if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                e.preventDefault();
                e.currentTarget.blur();
              }
            }}
          />
        ) : (
          <p
            onDoubleClick={(e) => {
              e.stopPropagation();
              const nodeKey = `${type}:${id}`;
              setEditingKey(nodeKey);
            }}
            className="truncate flex-1 min-w-0"
          >
            {title}
          </p>
        )}
      </div>

      <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
        {type === "part" && <PartDropdownMenu partId={id} />}
        {type === "chapter" && <ChapterDropdownMenu chapterId={id} />}
        {type === "scene" && <SceneDropdownMenu sceneId={id} />}
      </div>
    </div>
  );
}
