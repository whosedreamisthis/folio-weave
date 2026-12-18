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

export default function ManuscriptDropdownMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="group shrink-0" onClick={(e) => e.stopPropagation()}>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger
          render={
            <Button
              onClick={() => setIsOpen(true)}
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
            <DropdownMenuItem>
              <div className="flex gap-1 justify-start items-center">
                <Plus />
                <p>Add chapter</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <div className="flex gap-1 justify-start items-center">
                <Download />
                <p>Export as PDF</p>
              </div>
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
