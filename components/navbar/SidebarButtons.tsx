import { PanelLeft, PanelRight } from "lucide-react";
import React from "react";

interface SidebarButtonsProps {
  onToggleLeftSidebar: () => void;
  onToggleRightSidebar: () => void;
}

export default function SidebarButtons({
  onToggleLeftSidebar,
  onToggleRightSidebar,
}: SidebarButtonsProps) {
  return (
    <div className="border-b border-primary/20 p-2 flex justify-between mx-2">
      <button>
        <PanelLeft onClick={onToggleLeftSidebar} />
      </button>
      <button onClick={onToggleRightSidebar}>
        <PanelRight />
      </button>
    </div>
  );
}
