"use client";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function LeftSidebarTitle({ title }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="flex items-center justify-start gap-3 cursor-pointer"
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
      <h2 className="font-semibold">{title}</h2>
    </div>
  );
}
