"use client";
// import { UndoRedoButton } from "@/components/tiptap-ui/undo-redo-button";
import UndoRedoButton from "@/components/TipTap/UndoRedoButton";
import MarkButton from "@/components/TipTap/MarkButton";
import { useManuscriptEditor } from "@/context/EditorContext";
export default function EditorToolbar() {
  const { editor } = useManuscriptEditor();
  return (
    <div className="w-full border-b py-2">
      <div className="flex justify-center gap-3">
        <UndoRedoButton
          editor={editor}
          action="undo"
          data-size="extra-large"
          //   onExecuted={() => console.log("Action executed!")}
        />
        <UndoRedoButton
          editor={editor}
          action="redo"
          // hideWhenUnavailable={true}
          // showShortcut={true}
          //   onExecuted={() => console.log("Action executed!")}
        />
        <MarkButton type="bold" editor={editor} />
        <MarkButton type="italic" editor={editor} />
      </div>
    </div>
  );
}
