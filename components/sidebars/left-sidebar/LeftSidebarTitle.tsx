"use client";
import ManuscriptDropDownMenu from "@/components/manuscript/drop-down-menus/ManuscriptDropDownMenu";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

interface LeftSidebarTitleProps {
  title: string;
  isExpanded?: boolean;
  setIsExpanded?: (expand: boolean) => void;
}
export default function LeftSidebarTitle({
  title,
  isExpanded,
  setIsExpanded,
}: LeftSidebarTitleProps) {
  return (
    <div
      className="flex items-center justify-between gap-3 cursor-pointer"
      onClick={() => setIsExpanded && setIsExpanded(!isExpanded)}
    >
      <div className="flex items-center gap-2">
        {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        <h2 className="font-semibold">{title}</h2>
      </div>

      <ManuscriptDropDownMenu />
    </div>
  );
}
