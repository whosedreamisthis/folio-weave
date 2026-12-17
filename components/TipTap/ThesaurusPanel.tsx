"use client";

import { useEffect, useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  fetchSynonyms,
  getTargetWordRange,
  type SynonymItem,
} from "@/lib/thesaurus";

interface ThesaurusPanelProps {
  editor: Editor | null;
  onClose: () => void;
}

function matchCase(replacement: string, original: string): string {
  if (!original) return replacement;
  if (original === original.toUpperCase() && original.length > 1) {
    return replacement.toUpperCase();
  }
  if (original[0] === original[0].toUpperCase()) {
    return replacement.charAt(0).toUpperCase() + replacement.slice(1);
  }
  return replacement;
}

export default function ThesaurusPanel({
  editor,
  onClose,
}: ThesaurusPanelProps) {
  const [loading, setLoading] = useState(false);
  const [targetWord, setTargetWord] = useState("");
  const [range, setRange] = useState<{ from: number; to: number } | null>(null);
  const [synonyms, setSynonyms] = useState<SynonymItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!editor) return;
    const found = getTargetWordRange(editor);
    if (!found) {
      setTargetWord("");
      setRange(null);
      setSynonyms([]);
      setError("Select or place your cursor in a word first.");
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);
    setTargetWord(found.word);
    setRange({ from: found.from, to: found.to });

    fetchSynonyms(found.word)
      .then((results) => {
        if (cancelled) return;
        setSynonyms(results);
        if (results.length === 0) {
          setError(`No synonyms found for "${found.word}".`);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load synonyms right now.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [editor]);

  function applySynonym(synonym: string) {
    if (!editor || !range) return;
    const cased = matchCase(synonym, targetWord);
    editor
      .chain()
      .focus()
      .insertContentAt({ from: range.from, to: range.to }, cased)
      .run();
    onClose();
  }

  return (
    <div className="w-64 rounded-md border bg-background p-3 shadow-md">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold">
          {targetWord ? `Synonyms for "${targetWord}"` : "Thesaurus"}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="text-xs opacity-70 hover:opacity-100"
        >
          Close
        </button>
      </div>

      {loading && <p className="text-xs opacity-70">Searching...</p>}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {!loading && synonyms.length > 0 && (
        <ul className="max-h-52 space-y-1 overflow-y-auto">
          {synonyms.map((item, idx) => (
            <li key={`${item.word}-${idx}`}>
              <button
                type="button"
                onClick={() => applySynonym(item.word)}
                className="flex w-full items-center justify-between rounded px-2 py-1 text-left text-sm hover:bg-muted"
              >
                <span>{matchCase(item.word, targetWord)}</span>
                {item.pos && (
                  <span className="text-[11px] opacity-60">{item.pos}</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
