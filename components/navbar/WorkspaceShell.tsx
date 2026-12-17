"use client";

import React, { useState, useEffect, ReactNode } from "react";
import SidebarButtons from "./SidebarButtons";

function useIsMdUp() {
  const [isMdUp, setIsMdUp] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMdUp;
}

export default function WorkspaceShell({
  leftSidebar,
  rightSidebar,
  children,
}: {
  leftSidebar: ReactNode;
  rightSidebar: ReactNode;
  children: ReactNode;
}) {
  const isMdUp = useIsMdUp();
  const [isLeftSidebarOpen, setIsLeftSidebarOpen] = useState(true);
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);

  const anyMobileDrawerOpen =
    !isMdUp && (isLeftSidebarOpen || isRightSidebarOpen);

  const leftMobileTransform = isLeftSidebarOpen
    ? "translateX(0px)"
    : "translateX(-100%)";
  const rightMobileTransform = isRightSidebarOpen
    ? "translateX(0px)"
    : "translateX(100%)";

  const toggleLeftSidebarHandler = () => {
    setIsLeftSidebarOpen((prev) => !prev);
    if (!isMdUp) {
      setIsRightSidebarOpen(false);
    }
  };
  const toggleRightSidebarHandler = () => {
    setIsRightSidebarOpen((prev) => !prev);
    if (!isMdUp) {
      setIsLeftSidebarOpen(false);
    }
  };
  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      {/* Always visible above sidebars */}
      <div className="relative z-50 shrink-0 bg-background">
        <SidebarButtons
          onToggleLeftSidebar={toggleLeftSidebarHandler}
          onToggleRightSidebar={toggleRightSidebarHandler}
        />
      </div>

      {/* Workspace area below the button bar */}
      <div className="relative flex flex-1 min-h-0 overflow-hidden">
        {/* Backdrop scoped to the workspace row */}
        <div
          onClick={() => {
            setIsLeftSidebarOpen(false);
            setIsRightSidebarOpen(false);
          }}
          aria-hidden="true"
          style={{ transition: "opacity 300ms ease-in-out" }}
          className={`absolute inset-0 z-30 bg-black/40 md:hidden ${
            anyMobileDrawerOpen
              ? "opacity-100"
              : "pointer-events-none opacity-0"
          }`}
        />

        {/* Left Sidebar: same h-full height as desktop */}
        <aside
          style={{
            marginLeft: isMdUp ? (isLeftSidebarOpen ? "0px" : "-300px") : "0px",
            transform: isMdUp ? "translateX(0px)" : leftMobileTransform,
            transition: isMdUp
              ? "margin-left 300ms ease-in-out"
              : "transform 300ms ease-in-out",
          }}
          className="absolute inset-y-0 left-0 z-40 h-full w-[300px] max-w-[85vw] bg-background shadow-lg overflow-hidden md:static md:inset-auto md:z-auto md:max-w-none md:h-full md:shrink-0 md:shadow-none"
        >
          {leftSidebar}
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0 h-full overflow-auto">{children}</div>

        {/* Right Sidebar: same h-full height as desktop */}
        <aside
          style={{
            marginRight: isMdUp
              ? isRightSidebarOpen
                ? "0px"
                : "-300px"
              : "0px",
            transform: isMdUp ? "translateX(0px)" : rightMobileTransform,
            transition: isMdUp
              ? "margin-right 300ms ease-in-out"
              : "transform 300ms ease-in-out",
          }}
          className="absolute inset-y-0 right-0 z-40 h-full w-[300px] max-w-[85vw] bg-background shadow-lg overflow-hidden md:static md:inset-auto md:z-auto md:max-w-none md:h-full md:shrink-0 md:shadow-none"
        >
          {rightSidebar}
        </aside>
      </div>
    </div>
  );
}
