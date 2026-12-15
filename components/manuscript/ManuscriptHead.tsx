import React from "react";
import type { LucideIcon } from "lucide-react";
interface ManuscriptHeadProps {
  icon: LucideIcon;
  title: string;
  level: number;
}
export default function ManuscriptHead({
  icon: Icon,
  title,
  level,
}: ManuscriptHeadProps) {
  console.log(
    "LEVEL",
    level,
    title,
    `flex gap-2 items-center text-black text-sm`,
  );
  return (
    <div
      style={{ paddingLeft: `${level * 1.5}rem` }}
      className={`flex gap-2 items-center text-black text-sm my-2`}
    >
      <Icon size={16} />
      <p> {title}</p>
    </div>
  );
}
