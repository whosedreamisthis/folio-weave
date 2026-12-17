"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import useManuscriptStore from "@/store/manuscriptStore";
import { createNodeUrl } from "@/lib/manuscriptUtils";
import { useManuscriptEditor } from "@/context/EditorContext";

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
  const projectId = useManuscriptStore((state) => state.projectId);

  const [isHovering, setIsHovering] = useState<boolean>(false);
  const router = useRouter();
  const { setIsSearchPanelOpen } = useManuscriptEditor();
  function clickHandler() {
    const url = createNodeUrl(type, id, projectId);
    router.replace(url);
    setIsSearchPanelOpen(false);
    console.log("SET IS SEARCH PANEL TO FALSE");
    if (setActive) setActive();
  }
  return (
    <div
      onClick={clickHandler}
      style={{ paddingLeft: `${level * 1.5}rem` }}
      className={`flex gap-2 items-center text-sm my-2 cursor-pointer py-2 rounded-md
        ${isActive ? "text-white bg-primary" : "text-black bg-secondary/50"}
        `}
    >
      <div
        onClick={(e) => {
          if (isExpandable && onToggle) {
            e.stopPropagation();
            onToggle();
          }
        }}
        onMouseEnter={() => {
          setIsHovering(true);
        }}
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
      <p> {title}</p>
    </div>
  );
}
