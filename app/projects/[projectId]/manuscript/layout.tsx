import { ReactNode } from "react";
import EditorToolbar from "@/components/TipTap/EditorToolbar";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col h-dvh w-full overflow-hidden">
      <div className="sticky shrink-0 z-20 bg-white">
        <EditorToolbar />
      </div>
      <div className="flex-1 min-h-0 overflow-y-auto">{children}</div>
    </div>
  );
}
