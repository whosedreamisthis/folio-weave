"use client";

import React, { useState, ReactNode } from "react";
import SidebarButtons from "./SidebarButtons";

export default function WorkspaceShell({
  leftSidebar,
  rightSidebar,
  children,
}: {
  leftSidebar: ReactNode;
  rightSidebar: ReactNode;
  children: ReactNode;
}) {
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(true);

  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      <SidebarButtons
        onToggleLeftSidebar={() => setIsLeftSidebarOpen((prev) => !prev)}
        onToggleRightSidebar={() => setIsRightSidebarOpen((prev) => !prev)}
      />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <aside
          style={{
            marginLeft: isLeftSidebarOpen ? "0px" : "-300px",
            transition: "margin-left 300ms ease-in-out",
          }}
          className="w-[300px] h-full shrink-0 overflow-hidden"
        >
          {leftSidebar}
        </aside>

        <div className="flex-1 min-w-0 h-full overflow-auto">{children}</div>
        <aside
          style={{
            marginRight: isRightSidebarOpen ? "0px" : "-300px",
            transition: "margin-right 300ms ease-in-out",
          }}
          className="w-[300px] h-full shrink-0 overflow-hidden"
        >
          {rightSidebar}
        </aside>
      </div>
    </div>
  );
}
