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
import AddPartDropdownMenuItem from "./AddPartDropdownMenuItem";
import AddChapterDropdownMenuItem from "./AddChapterDropdownMenuItem";
import { exportToPdf } from "@/lib/export-pdf";

export default function ManuscriptDropdownMenu({
  manuscriptId,
}: {
  manuscriptId: number;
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
            <AddPartDropdownMenuItem />
            <AddChapterDropdownMenuItem />

            <DropdownMenuItem>
              <button
                className="flex gap-1 justify-start items-center cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  exportToPdf("manuscript", manuscriptId, "manuscript-export");
                  setIsOpen(false);
                }}
              >
                <Download />
                <p>Export as PDF</p>
              </button>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <ExpandAllDropdownMenuItem />

            <CollapseAllDropdownMenuItem />
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
