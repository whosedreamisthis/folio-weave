"use client";

import React, { useState } from "react";
import type { Editor } from "@tiptap/react";
import {
  getTargetWordRange,
  fetchSynonyms,
  type SynonymItem,
} from "@/lib/thesaurus";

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

export function ThesaurusPopover({ editor }: { editor: Editor | null }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [targetWord, setTargetWord] = useState("");
  const [range, setRange] = useState<{ from: number; to: number } | null>(null);
  const [synonyms, setSynonyms] = useState<SynonymItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleLookup() {
    if (!editor) return;
    const found = getTargetWordRange(editor);
    if (!found) {
      setError("Select or place your cursor in a word first.");
      setOpen(true);
      setSynonyms([]);
      return;
    }

    setOpen(true);
    setLoading(true);
    setError(null);
    setTargetWord(found.word);
    setRange({ from: found.from, to: found.to });

    try {
      const results = await fetchSynonyms(found.word);
      setSynonyms(results);
      if (results.length === 0) {
        setError(`No synonyms found for "${found.word}".`);
      }
    } catch {
      setError("Could not load synonyms right now.");
    } finally {
      setLoading(false);
    }
  }

  function applySynonym(synonym: string) {
    if (!editor || !range) return;
    const cased = matchCase(synonym, targetWord);
    editor
      .chain()
      .focus()
      .insertContentAt({ from: range.from, to: range.to }, cased)
      .run();
    setOpen(false);
  }

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={handleLookup}
        className="px-2.5 py-1 text-sm rounded border bg-background hover:bg-muted"
      >
        Thesaurus
      </button>

      {open && (
        <div className="absolute right-0 mt-1.5 w-64 rounded-md border bg-popover p-3 text-popover-foreground shadow-md z-50">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold">
              {targetWord ? `Synonyms for "${targetWord}"` : "Thesaurus"}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              Close
            </button>
          </div>

          {loading && (
            <p className="text-xs text-muted-foreground">Searching...</p>
          )}
          {error && <p className="text-xs text-destructive">{error}</p>}

          {!loading && synonyms.length > 0 && (
            <ul className="max-h-52 overflow-y-auto space-y-1">
              {synonyms.map((item, idx) => (
                <li key={`${item.word}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => applySynonym(item.word)}
                    className="w-full flex items-center justify-between px-2 py-1 text-left text-sm rounded hover:bg-accent"
                  >
                    <span>{matchCase(item.word, targetWord)}</span>
                    {item.pos && (
                      <span className="text-[11px] text-muted-foreground">
                        {item.pos}
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
