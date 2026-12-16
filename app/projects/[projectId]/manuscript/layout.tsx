import React, { ReactNode } from "react";
import EditorBar from "@/components/manuscript/EditorBar";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <EditorBar />
      {children}
    </div>
  );
}
