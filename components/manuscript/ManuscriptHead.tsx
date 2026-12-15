import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
interface ManuscriptHeadProps {
  icon: LucideIcon;
  title: string;
  level: number;
  isExpandable?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}
export default function ManuscriptHead({
  icon: Icon,
  title,
  level,
  isExpandable,
  isExpanded,
  onToggle,
}: ManuscriptHeadProps) {
  const [isHovering, setIsHovering] = useState<boolean>(false);
  console.log(
    "LEVEL",
    level,
    title,
    `flex gap-2 items-center text-black text-sm`,
  );
  return (
    <div
      style={{ paddingLeft: `${level * 1.5}rem` }}
      className={`flex gap-2 items-center text-black text-sm my-2 cursor-pointer`}
    >
      <div
        onClick={isExpandable ? onToggle : undefined}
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
