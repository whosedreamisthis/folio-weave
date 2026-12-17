"use client";
import { useEffect, useState } from "react";
import UndoRedoButton from "@/components/TipTap/UndoRedoButton";
import MarkButton from "@/components/TipTap/MarkButton";
import { useManuscriptEditor } from "@/context/EditorContext";
import SearchPanel from "@/components/TipTap/SearchPanel";
import SearchAndReplaceButton from "./SearchAndReplaceButton";
import useEditorContext from "@/store/manuscriptStore";
import FontSizePanel from "./FontSizePanel";
import { BookA, LetterT } from "lucide-react";
import ThesaurusPanel from "./ThesaurusPanel";

export default function EditorToolbar() {
  const { editor, setIsSearchPanelOpen, isSearchPanelOpen } =
    useManuscriptEditor();
  const [isFontSizePanelOpen, setIsFontSizePanelOpen] = useState(false);
  const [isThesaurusPanelOpen, setIsThesaurusPanelOpen] = useState(false);

  function togglePanelHandler() {
    setIsSearchPanelOpen(!isSearchPanelOpen);
  }

  useEffect(() => {
    editor?.chain().focus().setFontSize("12px").run();
  }, []);
  return (
    <div className="relative w-full border-b py-2">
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
          <button
            onClick={() => {
              setIsFontSizePanelOpen((prev) => !prev);
              setIsThesaurusPanelOpen(false);
            }}
          >
            <LetterT size={20} />
          </button>

          <button
            onClick={() => {
              setIsThesaurusPanelOpen((prev) => !prev);
              setIsFontSizePanelOpen(false);
            }}
          >
            <BookA size={20} />
          </button>
        </div>

        {isSearchPanelOpen && (
          <SearchPanel
            editor={editor}
            onClose={() => {
              setIsSearchPanelOpen(false);
            }}
          />
        )}

        {isFontSizePanelOpen && (
          <div className="absolute top-full right-40 -translate-x-1/2 mt-2 z-30">
            <FontSizePanel editor={editor} />
          </div>
        )}

        {isThesaurusPanelOpen && (
          <div className="absolute top-full right-24 -translate-x-1/2 mt-2 z-30">
            <ThesaurusPanel
              editor={editor}
              onClose={() => setIsThesaurusPanelOpen(false)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
