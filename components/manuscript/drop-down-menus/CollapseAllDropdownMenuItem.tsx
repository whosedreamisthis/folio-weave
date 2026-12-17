"use client";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import useManuscriptStore from "@/store/manuscriptStore";
import { ChevronsDownUp } from "lucide-react";
export default function CollapseAllDropDownMenu() {
  const setExpandedKeys = useManuscriptStore((state) => state.setExpandedKeys);
  return (
    <DropdownMenuItem
      onClick={() => {
        setExpandedKeys(new Set<string>());
      }}
    >
      <div className="flex gap-1 justify-start items-center">
        <ChevronsDownUp />
        <p>Collapse all</p>
      </div>
    </DropdownMenuItem>
  );
}
