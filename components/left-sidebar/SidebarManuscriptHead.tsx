import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
interface SidebarManuscriptHeadProps {
  icon: LucideIcon;
  title: string;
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
  level,
  isExpandable,
  isExpanded,
  onToggle,
  setActive,
  isActive,
}: SidebarManuscriptHeadProps) {
  const [isHovering, setIsHovering] = useState<boolean>(false);

  return (
    <div
      onClick={setActive}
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
