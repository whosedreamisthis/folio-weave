"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, Ellipsis, Plus } from "lucide-react";

import React, { useState } from "react";
import CollapseAllDropdownMenuItem from "./CollapseAllDropdownMenuItem";
import ExpandAllDropdownMenuItem from "./ExpandAllDropdownMenuItem";
import AddChapterDropdownMenuItem from "./AddChapterDropdownMenuItem";
import AddSceneDropdownMenuItem from "./AddSceneDropdownMenuItem";
import { exportToPdf } from "@/lib/export-pdf";

export default function ChapterDropdownMenu({
  chapterId,
}: {
  chapterId: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="group shrink-0" onClick={(e) => e.stopPropagation()}>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              className={`${!isOpen ? "invisible group-hover:visible" : "visible"}`}
            >
              <Ellipsis />
            </Button>
          }
        />
        <DropdownMenuContent className="w-40">
          <DropdownMenuGroup>
            <AddSceneDropdownMenuItem chapterId={chapterId} />

            <DropdownMenuItem>
              <button
                className="flex gap-1 justify-start items-center cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  exportToPdf("chapter", chapterId, "chapter-export");
                  setIsOpen(false);
                }}
              >
                <Download />
                <p>Export as PDF</p>
              </button>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
