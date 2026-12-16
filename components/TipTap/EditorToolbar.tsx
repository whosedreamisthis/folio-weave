"use client";
import { useState } from "react";
import UndoRedoButton from "@/components/TipTap/UndoRedoButton";
import MarkButton from "@/components/TipTap/MarkButton";
import { useManuscriptEditor } from "@/context/EditorContext";
import SearchPanel from "@/components/TipTap/SearchPanel";
import SearchAndReplaceButton from "./SearchAndReplaceButton";
import useEditorContext from "@/store/manuscriptStore";

export default function EditorToolbar() {
  const { editor, setIsSearchPanelOpen, isSearchPanelOpen } =
    useManuscriptEditor();
  console.log("isSearchPanelOpen", isSearchPanelOpen);

  function togglePanelHandler() {
    setIsSearchPanelOpen(!isSearchPanelOpen);
  }
  return (
    <div className="w-full border-b py-2">
      <div className="flex flex-col justify-center items-center gap-3">
        <div className="flex justify-center gap-3 items-center">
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
          <SearchAndReplaceButton
            onToggle={togglePanelHandler}
            isOpen={isSearchPanelOpen}
          />
        </div>

        <SearchPanel
          editor={editor}
          isOpen={isSearchPanelOpen}
          onClose={() => {
            console.log("CLOSE search panel ", isSearchPanelOpen);

            setIsSearchPanelOpen(false);
          }}
        />
      </div>
    </div>
  );
}
