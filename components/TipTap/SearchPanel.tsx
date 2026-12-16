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
    replaceAll,
  } = useSearchAndReplace({
    editor,
    hideWhenUnavailable: true,
  });

  if (!isVisible) return null;

  return (
    <div role="search" className={`${isOpen ? "" : "hidden"} w-full`}>
      <div className="flex flex-col gap-2">
        <div className="flex gap-3 items-center justify-center mx-10">
          <input
            aria-label="Search"
            value={searchTerm}
            disabled={!canSearch}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="border rounded-md flex-1 py-1 px-2 border-slate-400 focus:ring-primary/50 focus:ring-3 focus:outline-none"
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
        <div className="flex gap-4 items-center justify-center mx-10">
          <input
            aria-label="Replace"
            placeholder="Replace with"
            value={replaceTerm}
            disabled={!canSearch}
            onChange={(event) => setReplaceTerm(event.target.value)}
            className="border rounded-md flex-1 py-1 px-2 focus:ring-primary/50 border-slate-400 focus:ring-3 focus:outline-none"
          />
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!canReplace}
              onClick={replaceCurrent}
              className="border border-slate-400  rounded-md px-2 py-1"
            >
              Replace
            </button>
            <button
              type="button"
              disabled={!canReplace}
              onClick={replaceAll}
              className="border border-slate-400  rounded-md px-2 py-1"
            >
              Replace All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
