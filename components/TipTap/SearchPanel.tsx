import type { Editor } from "@tiptap/react";
import { useSearchAndReplace } from "@/components/tiptap-ui/search-and-replace";
import { CaseSensitive, ChevronLeft, ChevronRight, X } from "lucide-react";

export default function SearchPanel({
  editor,
  isOpen,
  onClose,
}: {
  editor: Editor | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  const {
    isVisible,
    canSearch,
    searchTerm,
    replaceTerm,
    resultCountLabel,
    caseSensitive,
    canNavigate,
    canReplace,
    setSearchTerm,
    setReplaceTerm,
    toggleCaseSensitive,
    goToNext,
    goToPrevious,
    replaceCurrent,
  } = useSearchAndReplace({
    editor,
    hideWhenUnavailable: true,
  });

  if (!isVisible) return null;

  return (
    <div role="search" className={`${isOpen ? "" : "hidden"} w-full`}>
      <div className="flex flex-col">
        <div className="flex gap-3 items-center justify-center mx-10">
          <input
            aria-label="Search"
            value={searchTerm}
            disabled={!canSearch}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="border rounded-md flex-1 py-1 px-2"
            placeholder="Find"
          />
          <div className="flex gap-5 items-center ml-2">
            <button
              type="button"
              disabled={!canNavigate}
              onClick={goToPrevious}
              className="cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              disabled={!canNavigate}
              onClick={goToNext}
              className="cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
            <button
              type="button"
              aria-pressed={caseSensitive}
              disabled={!canSearch}
              onClick={toggleCaseSensitive}
              className="cursor-pointer"
            >
              <CaseSensitive size={18} />
            </button>
            <button type="button" onClick={onClose} className="cursor-pointer">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="flex gap-3"></div>
      </div>
      {/* 
      <input
        aria-label="Replace"
        value={replaceTerm}
        disabled={!canSearch}
        onChange={(event) => setReplaceTerm(event.target.value)}
      />
      <span>{resultCountLabel}</span>
 
 
      <button type="button" disabled={!canReplace} onClick={replaceCurrent}>
        Replace
      </button> */}
    </div>
  );
}
