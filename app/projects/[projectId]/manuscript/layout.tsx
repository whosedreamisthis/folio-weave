import { ReactNode } from "react";
import EditorToolbar from "@/components/TipTap/EditorToolbar";

export default function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 w-full">
      <EditorToolbar />
      {children}
    </div>
  );
}
