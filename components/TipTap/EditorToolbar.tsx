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
import ButtonWithTooltip from "./ButtonWithTooltip";

export default function EditorToolbar() {
  const { editor, setIsSearchPanelOpen, isSearchPanelOpen } =
    useManuscriptEditor();
  const [isFontSizePanelOpen, setIsFontSizePanelOpen] = useState(false);
  const [isThesaurusPanelOpen, setIsThesaurusPanelOpen] = useState(false);

  function togglePanelHandler() {
    setIsSearchPanelOpen(!isSearchPanelOpen);
    setIsFontSizePanelOpen(false);
    setIsThesaurusPanelOpen(false);
  }

  return (
    <div className="relative w-full shrink-0 border-b py-2">
      <div className="flex flex-col justify-center items-center gap-3">
        <div className="flex justify-center gap-3 items-center">
          <ButtonWithTooltip tooltipKey={"undo"} text="Undo">
            <UndoRedoButton
              editor={editor}
              action="undo"
              data-size="extra-large"
              //   onExecuted={() => console.log("Action executed!")}
            />
          </ButtonWithTooltip>
          <ButtonWithTooltip tooltipKey={"redo"} text="Redo">
            <UndoRedoButton editor={editor} action="redo" />
          </ButtonWithTooltip>

          <ButtonWithTooltip tooltipKey={"bold"} text="Bold">
            <MarkButton type="bold" editor={editor} />
          </ButtonWithTooltip>
          <ButtonWithTooltip tooltipKey={"italic"} text="Italic">
            <MarkButton type="italic" editor={editor} />
          </ButtonWithTooltip>

          <ButtonWithTooltip tooltipKey={"search"} text="Search">
            <SearchAndReplaceButton
              onToggle={togglePanelHandler}
              isOpen={isSearchPanelOpen}
            />
          </ButtonWithTooltip>

          <ButtonWithTooltip tooltipKey={"font-size"} text="Font Size">
            <button
              onClick={() => {
                setIsFontSizePanelOpen((prev) => !prev);
                setIsThesaurusPanelOpen(false);
                setIsSearchPanelOpen(false);
              }}
            >
              <LetterT size={20} />
            </button>
          </ButtonWithTooltip>

          <ButtonWithTooltip tooltipKey={"thesaurus"} text="Thesaurus">
            <button
              onClick={() => {
                setIsThesaurusPanelOpen((prev) => !prev);
                setIsFontSizePanelOpen(false);
                setIsSearchPanelOpen(false);
              }}
            >
              <BookA size={20} />
            </button>
          </ButtonWithTooltip>
        </div>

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
