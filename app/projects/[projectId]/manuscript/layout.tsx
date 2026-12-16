import React, { ReactNode } from "react";
import EditorToolbar from "@/components/TipTap/EditorToolbar";
import EditorProvider from "@/context/EditorContext";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <EditorProvider>
        <EditorToolbar />
        {children}
      </EditorProvider>
    </div>
  );
}
